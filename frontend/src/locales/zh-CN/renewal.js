// zh-CN - renewal（合同续约管理，合同业务模块）
export default {
  renewal: {
    tab: '续约信息',
    title: '续约信息',
    add: '新增续约',
    edit: '编辑续约',
    empty: '暂无续约信息',
    loading: '加载中...',
    execute: '执行续约',
    column: {
      renewalType: '续约方式',
      expiryDate: '合同到期日',
      remindDaysBefore: '提醒天数',
      status: '状态',
      newExpiryDate: '续约后到期日',
      actions: '操作'
    },
    type: {
      AUTO: '自动续约',
      MANUAL: '手动续约',
      NONE: '不续约'
    },
    status: {
      PENDING: '待处理',
      IN_PROGRESS: '洽谈中',
      RENEWED: '已续约',
      EXPIRED: '已过期',
      NOT_RENEWING: '不续约'
    },
    form: {
      renewalType: '续约方式',
      expiryDate: '合同到期日',
      remindDaysBefore: '提前提醒天数',
      status: '续约状态',
      newExpiryDate: '续约后到期日',
      remark: '备注',
      remarkPlaceholder: '请输入备注'
    },
    execute: {
      title: '执行续约',
      newExpiryDate: '续约后到期日',
      remark: '备注',
      remarkPlaceholder: '请输入续约说明',
      confirm: '确认续约',
      confirmText: '确定执行续约？该操作会更新续约后到期日并记录历史。',
      success: '续约已执行',
      required: '请选择续约后到期日',
      afterCurrent: '续约后到期日必须晚于当前到期日'
    },
    history: {
      title: '续约历史',
      action: '操作',
      oldExpiryDate: '原到期日',
      newExpiryDate: '新到期日',
      remark: '备注',
      operatedAt: '操作时间',
      empty: '暂无续约历史'
    },
    action: {
      save: '保存',
      edit: '编辑',
      delete: '删除',
      cancel: '取消'
    },
    message: {
      created: '续约信息已创建',
      updated: '续约信息已更新',
      deleted: '续约信息已删除',
      required: '请填写必填项',
      operationFailed: '操作失败，请重试'
    },
    stats: {
      pending: '待处理',
      upcoming: '即将到期',
      renewed: '已续约',
      expired: '已过期'
    }
  }
}
