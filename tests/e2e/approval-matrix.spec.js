/**
 * 审批矩阵（平台底座）e2e：
 * 列表可见、新增规则、表单校验提示、删除规则。
 *
 * ⚠️ 必须通过 `bash scripts/run-e2e.sh approval-matrix` 运行（独立内存库），
 * 不要对着持久化库跑管理类用例。
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'

const PAGE = '/platform/approval-matrix'

function uniqueName(prefix = 'E2E审批矩阵') {
  return `${prefix}-${Date.now()}`
}

async function openMatrix(page) {
  await login(page)
  await page.goto(PAGE)
  await expect(page.locator('[data-testid="approval-matrix-table"]')).toBeVisible({ timeout: 10000 })
}

/** 在已打开的弹窗里填写名称与首个审批节点标识 */
async function fillRule(page, name) {
  const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
  await expect(dialog).toBeVisible({ timeout: 10000 })
  await dialog.locator('input[placeholder="请输入规则名称"]').fill(name)
  await dialog.locator('input[placeholder="角色码或用户ID"]').first().fill('manager')
}

test.describe('审批矩阵', () => {
  test('列表页面可见并可新增规则', async ({ page }) => {
    await openMatrix(page)
    await expect(page.locator('text=审批矩阵').first()).toBeVisible()

    const name = uniqueName()
    await page.click('[data-testid="approval-matrix-add"]')
    await fillRule(page, name)
    await page.click('[data-testid="approval-matrix-submit"]')

    const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
    await expect(dialog).toBeHidden({ timeout: 10000 })
    await expect(page.locator('[data-testid="approval-matrix-table"]')).toContainText(name, { timeout: 10000 })
  })

  test('名称必填校验提示', async ({ page }) => {
    await openMatrix(page)
    await page.click('[data-testid="approval-matrix-add"]')

    const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
    await expect(dialog).toBeVisible({ timeout: 10000 })
    // 不填名称直接提交
    await page.click('[data-testid="approval-matrix-submit"]')

    await expect(dialog.locator('text=规则名称不能为空')).toBeVisible({ timeout: 5000 })
  })

  test('金额下限大于上限时校验提示', async ({ page }) => {
    await openMatrix(page)
    await page.click('[data-testid="approval-matrix-add"]')

    const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
    await expect(dialog).toBeVisible({ timeout: 10000 })
    await dialog.locator('input[placeholder="请输入规则名称"]').fill(uniqueName('E2E金额校验'))
    await dialog.locator('input[placeholder="角色码或用户ID"]').first().fill('manager')

    // 金额输入框：通过 label 定位下限/上限
    const minInput = dialog.locator('.el-form-item:has-text("金额下限") input')
    const maxInput = dialog.locator('.el-form-item:has-text("金额上限") input')
    await expect(minInput.first()).toBeVisible({ timeout: 5000 })
    await minInput.first().fill('100')
    await maxInput.first().fill('50')
    await maxInput.first().blur()

    await expect(dialog.locator('text=金额下限不能大于金额上限')).toBeVisible({ timeout: 5000 })

    // 清理：关闭弹窗
    await page.click('button:has-text("取消")')
  })

  test('删除规则', async ({ page }) => {
    await openMatrix(page)

    const name = uniqueName('E2E待删除')
    await page.click('[data-testid="approval-matrix-add"]')
    await fillRule(page, name)
    await page.click('[data-testid="approval-matrix-submit"]')
    await expect(page.locator('[data-testid="approval-matrix-dialog"]')).toBeHidden({ timeout: 10000 })

    const row = page.locator('[data-testid="approval-matrix-table"] tr', { hasText: name })
    await expect(row).toBeVisible({ timeout: 10000 })
    await row.locator('button:has-text("删除")').click()

    const confirmBtn = page.locator('.el-message-box__btns button:has-text("确定")')
    await expect(confirmBtn).toBeVisible({ timeout: 5000 })
    await confirmBtn.click()

    await expect(page.locator('[data-testid="approval-matrix-table"]')).not.toContainText(name, { timeout: 10000 })
  })

  /**
   * 端到端「配置 → 生效」：
   * 在审批矩阵页配置「bizType=CONTRACT + 金额区间 [100000, 200000]」规则，
   * 指定一个本次测试唯一的候选角色；再提交一份该金额区间的合同审批，
   * 断言生成的审批任务出现在该角色的待办（候选组）里。
   *
   * 关键点：候选角色是本用例唯一生成的，只有**矩阵命中**才会出现；
   * 若业务侧未写入 bizType/amount，规则不会命中，任务会落到部门上溯兜底，
   * 本断言即失败 —— 因此这是有意义的强断言，而非无意义放松。
   *
   * 注：priority=1 保证优先于同库里其他通配规则（默认 priority=100）先命中。
   */
  test('金额区间规则配置后，合同审批命中矩阵并进入指定角色待办', async ({ page }) => {
    await login(page)
    const token = await page.evaluate(() => localStorage.getItem('token'))
    const authHeaders = { Authorization: `Bearer ${token}` }

    const suffix = Date.now()
    const ruleName = `E2E矩阵命中-${suffix}`
    const matrixGroup = `e2e_matrix_role_${suffix}`
    const amount = 150000
    let createdRuleId = null

    try {
      // 1) 审批矩阵页配置规则
      await page.goto(PAGE)
      await expect(page.locator('[data-testid="approval-matrix-table"]')).toBeVisible({ timeout: 10000 })
      await page.click('[data-testid="approval-matrix-add"]')

      const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
      await expect(dialog).toBeVisible({ timeout: 10000 })
      await dialog.locator('input[placeholder="请输入规则名称"]').fill(ruleName)
      await dialog.locator('input[placeholder="业务方传入，留空表示不限"]').fill('CONTRACT')

      const minInput = dialog.locator('.el-form-item:has-text("金额下限") input').first()
      const maxInput = dialog.locator('.el-form-item:has-text("金额上限") input').first()
      await minInput.fill('100000')
      await maxInput.fill('200000')
      await maxInput.blur()

      const priorityInput = dialog.locator('.el-form-item:has-text("优先级") input').first()
      await priorityInput.fill('1')
      await priorityInput.blur()

      await dialog.locator('input[placeholder="角色码或用户ID"]').first().fill(matrixGroup)
      await page.click('[data-testid="approval-matrix-submit"]')
      await expect(dialog).toBeHidden({ timeout: 10000 })
      await expect(page.locator('[data-testid="approval-matrix-table"]')).toContainText(ruleName, { timeout: 10000 })

      // 记录规则ID用于清理（允许为空，不影响断言）
      const listRes = await page.request.get('/api/platform/approval-matrix', { headers: authHeaders })
      if (listRes.ok()) {
        const body = await listRes.json()
        const rules = Array.isArray(body) ? body : (body && body.data) || []
        const created = rules.find((r) => r.name === ruleName)
        createdRuleId = created ? created.id : null
      }

      // 2) 创建一份落在该金额区间的合同（API，稳定）
      const createRes = await page.request.post('/api/contracts', {
        headers: authHeaders,
        data: {
          title: `E2E矩阵合同-${suffix}`,
          type: 'purchase',
          amount,
          currency: 'CNY',
          partyA: 'E2E甲方',
          partyB: 'E2E乙方'
        }
      })
      expect(createRes.ok()).toBeTruthy()
      const contract = await createRes.json()
      expect(contract.id).toBeTruthy()

      // 3) 提交合同审批
      const submitRes = await page.request.post(`/api/contracts/${contract.id}/submit`, {
        headers: authHeaders,
        data: {}
      })
      expect(submitRes.ok()).toBeTruthy()
      const submitBody = await submitRes.json()
      const processInstanceId = submitBody.processInstanceId
      expect(processInstanceId).toBeTruthy()

      // 4) 断言：审批任务出现在规则指定角色的待办（候选组）里，且正是本合同
      const taskUrl = `/api/workflow/tasks?groupId=${encodeURIComponent(matrixGroup)}`
      await expect
        .poll(async () => {
          const res = await page.request.get(taskUrl, { headers: authHeaders })
          if (!res.ok()) return 0
          const tasks = await res.json()
          return (Array.isArray(tasks) ? tasks : []).filter(
            (t) => t.processInstanceId === processInstanceId
              && String(t.variables && t.variables.contractId) === String(contract.id)
          ).length
        }, { timeout: 15000, message: '合同审批任务未进入矩阵指定角色的待办' })
        .toBeGreaterThan(0)

      // 5) 进一步确认流程变量确实写入了 bizType / 数值型 amount（而不是靠兜底）
      const taskRes = await page.request.get(taskUrl, { headers: authHeaders })
      const tasks = await taskRes.json()
      const task = tasks.find((t) => t.processInstanceId === processInstanceId)
      expect(task).toBeTruthy()
      expect(task.variables.bizType).toBe('CONTRACT')
      expect(Number(task.variables.amount)).toBe(amount)
    } finally {
      // 清理测试规则，避免影响后续用例
      if (createdRuleId) {
        await page.request.delete(`/api/platform/approval-matrix/${createdRuleId}`, { headers: authHeaders })
      }
    }
  })
})
