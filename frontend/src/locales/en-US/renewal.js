// en-US - renewal (contract renewals, contract business module)
export default {
  renewal: {
    tab: 'Renewal',
    title: 'Renewal',
    add: 'Add Renewal',
    edit: 'Edit Renewal',
    empty: 'No renewal info yet',
    loading: 'Loading...',
    execute: 'Execute Renewal',
    column: {
      renewalType: 'Renewal Type',
      expiryDate: 'Contract Expiry',
      remindDaysBefore: 'Remind Days',
      status: 'Status',
      newExpiryDate: 'New Expiry',
      actions: 'Actions'
    },
    type: {
      AUTO: 'Auto Renew',
      MANUAL: 'Manual Renew',
      NONE: 'No Renewal'
    },
    status: {
      PENDING: 'Pending',
      IN_PROGRESS: 'Negotiating',
      RENEWED: 'Renewed',
      EXPIRED: 'Expired',
      NOT_RENEWING: 'Not Renewing'
    },
    form: {
      renewalType: 'Renewal Type',
      expiryDate: 'Contract Expiry',
      remindDaysBefore: 'Remind Days Before',
      status: 'Renewal Status',
      newExpiryDate: 'New Expiry',
      remark: 'Remark',
      remarkPlaceholder: 'Enter remark'
    },
    execute: {
      title: 'Execute Renewal',
      newExpiryDate: 'New Expiry',
      remark: 'Remark',
      remarkPlaceholder: 'Enter renewal note',
      confirm: 'Confirm Renewal',
      confirmText: 'Execute the renewal? This updates the new expiry date and records history.',
      success: 'Renewal executed',
      required: 'Please select the new expiry date',
      afterCurrent: 'New expiry date must be later than the current expiry date'
    },
    history: {
      title: 'Renewal History',
      action: 'Action',
      oldExpiryDate: 'Old Expiry',
      newExpiryDate: 'New Expiry',
      remark: 'Remark',
      operatedAt: 'Operated At',
      empty: 'No renewal history'
    },
    action: {
      save: 'Save',
      edit: 'Edit',
      delete: 'Delete',
      cancel: 'Cancel'
    },
    message: {
      created: 'Renewal created',
      updated: 'Renewal updated',
      deleted: 'Renewal deleted',
      required: 'Please fill in required fields',
      operationFailed: 'Operation failed, please retry'
    },
    stats: {
      pending: 'Pending',
      upcoming: 'Upcoming',
      renewed: 'Renewed',
      expired: 'Expired'
    }
  }
}
