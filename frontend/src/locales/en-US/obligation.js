// en-US - obligation (contract obligations, contract business module)
export default {
  obligation: {
    tab: 'Obligations',
    title: 'Obligations',
    add: 'Add Obligation',
    edit: 'Edit Obligation',
    empty: 'No obligations yet',
    loading: 'Loading...',
    refreshOverdue: 'Refresh Overdue',
    refreshSuccess: 'Overdue status refreshed, {count} record(s)',
    filter: {
      status: 'Status',
      type: 'Type',
      overdue: 'Overdue',
      allStatus: 'All Statuses',
      allType: 'All Types',
      overdueOnly: 'Overdue only',
      notOverdueOnly: 'Not overdue only'
    },
    column: {
      type: 'Type',
      title: 'Title',
      responsible: 'Owner',
      dueDate: 'Due Date',
      status: 'Status',
      remind: 'Reminder',
      actions: 'Actions'
    },
    remindText: '{days} days ahead',
    type: {
      PAYMENT: 'Payment',
      DELIVERY: 'Delivery',
      REPORT: 'Report',
      COMPLIANCE: 'Compliance',
      OTHER: 'Other'
    },
    status: {
      PENDING: 'Pending',
      IN_PROGRESS: 'In Progress',
      DONE: 'Done',
      OVERDUE: 'Overdue',
      CANCELLED: 'Cancelled'
    },
    recurrence: {
      NONE: 'None',
      MONTHLY: 'Monthly',
      QUARTERLY: 'Quarterly',
      YEARLY: 'Yearly'
    },
    party: {
      OURS: 'Ours',
      THEIRS: 'Counterparty',
      BOTH: 'Both'
    },
    form: {
      type: 'Obligation Type',
      title: 'Title',
      description: 'Description',
      responsibleParty: 'Responsible Party',
      responsibleName: 'Owner',
      startDate: 'Start Date',
      dueDate: 'Due Date',
      recurrence: 'Recurrence',
      recurrenceCount: 'Periods',
      remindDaysBefore: 'Remind Days Before',
      titlePlaceholder: 'Enter obligation title',
      descriptionPlaceholder: 'Enter obligation description',
      responsibleNamePlaceholder: 'Enter owner name',
      recurrenceCountPlaceholder: 'Optional, blank means unlimited'
    },
    action: {
      edit: 'Edit',
      delete: 'Delete',
      complete: 'Mark Done',
      cancel: 'Cancel',
      reopen: 'Reopen',
      save: 'Save',
      confirm: 'Confirm'
    },
    complete: {
      title: 'Mark as Done',
      note: 'Completion Note',
      notePlaceholder: 'Enter completion note (optional)',
      confirm: 'Confirm Done',
      generatedNext: 'Next period obligation generated',
      done: 'Obligation completed'
    },
    message: {
      created: 'Obligation created',
      updated: 'Obligation updated',
      deleted: 'Obligation deleted',
      cancelled: 'Obligation cancelled',
      reopened: 'Obligation reopened',
      required: 'Please fill in required fields',
      operationFailed: 'Operation failed, please retry'
    },
    stats: {
      pending: 'To Do',
      overdue: 'Overdue',
      upcoming: 'Upcoming',
      completed: 'Completed'
    },
    todo: {
      title: 'Contract To-dos',
      upcomingObligations: 'Upcoming Obligations',
      overdueObligations: 'Overdue Obligations',
      upcomingRenewals: 'Expiring Contracts',
      empty: 'No to-dos'
    }
  }
}
