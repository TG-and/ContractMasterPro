// zh-CN - obligation（合同义务台账，合同业务模块）
export default {
  obligation: {
    tab: '义务台账',
    title: '义务台账',
    add: '新增义务',
    edit: '编辑义务',
    empty: '暂无义务记录',
    loading: '加载中...',
    refreshOverdue: '刷新逾期状态',
    refreshSuccess: '逾期状态已刷新，共 {count} 条',
    filter: {
      status: '状态',
      type: '类型',
      overdue: '逾期',
      allStatus: '全部状态',
      allType: '全部类型',
      overdueOnly: '仅看逾期',
      notOverdueOnly: '仅看未逾期'
    },
    column: {
      type: '类型',
      title: '标题',
      responsible: '责任人',
      dueDate: '截止日',
      status: '状态',
      remind: '提醒',
      actions: '操作'
    },
    remindText: '提前 {days} 天',
    type: {
      PAYMENT: '付款',
      DELIVERY: '交付',
      REPORT: '报告',
      COMPLIANCE: '合规',
      OTHER: '其他'
    },
    status: {
      PENDING: '待开始',
      IN_PROGRESS: '进行中',
      DONE: '已完成',
      OVERDUE: '已逾期',
      CANCELLED: '已取消'
    },
    recurrence: {
      NONE: '不重复',
      MONTHLY: '每月',
      QUARTERLY: '每季度',
      YEARLY: '每年'
    },
    party: {
      OURS: '我方',
      THEIRS: '对方',
      BOTH: '双方'
    },
    form: {
      type: '义务类型',
      title: '标题',
      description: '描述',
      responsibleParty: '责任方',
      responsibleName: '责任人',
      startDate: '起算日',
      dueDate: '截止日',
      recurrence: '周期',
      recurrenceCount: '周期数',
      remindDaysBefore: '提前提醒天数',
      titlePlaceholder: '请输入义务标题',
      descriptionPlaceholder: '请输入义务描述',
      responsibleNamePlaceholder: '请输入责任人',
      recurrenceCountPlaceholder: '可选，留空表示不限'
    },
    action: {
      edit: '编辑',
      delete: '删除',
      complete: '标记完成',
      cancel: '取消义务',
      reopen: '重新打开',
      save: '保存',
      confirm: '确定'
    },
    complete: {
      title: '标记完成',
      note: '完成说明',
      notePlaceholder: '请输入完成说明（可选）',
      confirm: '确认完成',
      generatedNext: '已生成下一期义务',
      done: '义务已完成'
    },
    message: {
      created: '义务已创建',
      updated: '义务已更新',
      deleted: '义务已删除',
      cancelled: '义务已取消',
      reopened: '义务已重新打开',
      required: '请填写必填项',
      operationFailed: '操作失败，请重试'
    },
    stats: {
      pending: '待办',
      overdue: '逾期',
      upcoming: '即将到期',
      completed: '已完成'
    },
    todo: {
      title: '合同待办',
      upcomingObligations: '即将到期义务',
      overdueObligations: '已逾期义务',
      upcomingRenewals: '即将到期合同',
      empty: '暂无待办'
    }
  }
}
