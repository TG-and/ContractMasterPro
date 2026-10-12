// en-US - template
export default {
  "template": {
    "title": "Contract Templates",
    "listTitle": "Contract Templates",
    "listDesc": "Manage company standard contract templates",
    "createNew": "Create Template",
    "editTitle": "Edit Template",
    "search": "Search templates...",
    "filterCategory": "All Categories",
    "categories": {
      "all": "All Categories",
      "purchase": "Purchase Contract",
      "service": "Service Contract",
      "rental": "Rental Contract",
      "labor": "Labor Contract",
      "other": "Other Contract"
    },
    "form": {
      "name": "Template Name",
      "namePlaceholder": "Enter template name",
      "category": "Category",
      "categoryPlaceholder": "Select a category",
      "description": "Description",
      "descriptionPlaceholder": "Enter template description",
      "content": "Content",
      "contentPlaceholder": "Enter template content...",
      "contentExample": "Enter template content...\nExample:\n{'{{'}project_name{'}}'} Software Development Contract\n\nParty A (Client): {'{{'}party_a{'}}'}\nParty B (Contractor): {'{{'}party_b{'}}'}\n\n1. Project Scope\nThe subject matter of this Contract is the development work commissioned by Party A to Party B with respect to {'{{'}project_name{'}}'}...\n\n2. Contract Amount\nThe total contract amount is RMB {'{{'}amount{'}}'} in words...",
      "contentTip": "Use the {'{{'}variable{'}}'} format to define variables",
      "basicInfo": "Basic Information",
      "variables": "Template Variables",
      "addVariable": "Add Variable",
      "varName": "Variable Name",
      "varNamePlaceholder": "e.g. {'{{'}party_a{'}}'}",
      "varLabel": "Display Name",
      "varLabelPlaceholder": "e.g. Party A Name",
      "varType": "Type",
      "varDefault": "Default Value",
      "varDefaultPlaceholder": "Default value (optional)",
      "varAction": "Actions",
      "noVariables": "No variables defined",
      "noVariablesTip": "Click \"Add Variable\" or use the {'{{'}variable{'}}'} format directly in the content",
      "varTypes": {
        "text": "Text",
        "number": "Number",
        "date": "Date",
        "amount": "Amount"
      },
      "attachment": "Template Attachment",
      "attachmentTip": "Upload a Word template file for users to download",
      "uploadPlaceholder": "Click or drag to upload a Word file",
      "uploadFormat": "Supports .docx and .doc formats",
      "publishSettings": "Publish Settings",
      "saveDraft": "Save Draft",
      "savePublish": "Save & Publish",
      "status": "Template Status",
      "draft": "Draft",
      "published": "Published"
    },
    "detail": {
      "preview": "Template Preview",
      "noContent": "No Content Preview",
      "noContentTip": "Please download the template file to view the full content",
      "showPreview": "Fill Variables to Preview",
      "hidePreview": "Close Preview",
      "fillVariables": "Fill in Variables to Generate a Preview",
      "refreshPreview": "Refresh Preview",
      "attachment": "Attachment",
      "noAttachment": "No Attachment",
      "templateVariables": "Template Variables",
      "noVariables": "No Variables",
      "varTip": "Required when creating a contract",
      "operationLog": "Activity Log",
      "download": "Download Template",
      "useTemplate": "Create Contract from Template",
      "updatedAt": "Updated at"
    },
    "actions": {
      "view": "View",
      "edit": "Edit",
      "delete": "Delete",
      "use": "Use Template"
    },
    "messages": {
      "createSuccess": "Template created successfully",
      "updateSuccess": "Template updated successfully",
      "deleteSuccess": "Template deleted successfully",
      "deleteConfirm": "Are you sure you want to delete the template \"{name}\"?",
      "useConfirm": "Are you sure you want to create a contract from \"{name}\"?",
      "saveDraft": "Draft saved successfully",
      "publishSuccess": "Template saved and published successfully",
      "fileUploadSuccess": "File uploaded successfully",
      "invalidFile": "Please upload a Word file",
      "nameRequired": "Please enter the template name",
      "categoryRequired": "Please select a template category"
    },
    "empty": {
      "title": "No Templates",
      "desc": "Create your first template"
    },
    "samples": {
      "varLabels": {
        "projectName": "Project Name",
        "partyA": "Party A Name",
        "partyB": "Party B Name",
        "amount": "Contract Amount",
        "amountChinese": "Amount in Words",
        "startDate": "Start Date",
        "endDate": "End Date"
      },
      "defaults": {
        "projectName": "XX System"
      },
      "list": {
        "swDevName": "Software Development Services Contract",
        "swDevDesc": "Service contract template for software development projects",
        "officePurchaseName": "Office Equipment Purchase Contract",
        "officePurchaseDesc": "Contract template for office equipment procurement",
        "officeRentalName": "Office Lease Contract",
        "officeRentalDesc": "Contract template for office space leasing",
        "laborName": "Employment Contract Template",
        "laborDesc": "Employment contract template for new employee onboarding",
        "frameworkName": "Procurement Framework Agreement",
        "frameworkDesc": "Framework agreement for long-term procurement cooperation",
        "consultingName": "Consulting Services Contract",
        "consultingDesc": "Contract template for consulting services"
      },
      "edit": {
        "name": "Software Development Services Contract",
        "description": "Service contract template for software development projects",
        "content": "{'{{'}project_name{'}}'} Software Development Contract\n\nParty A (Client): {'{{'}party_a{'}}'}\nParty B (Contractor): {'{{'}party_b{'}}'}\n\n1. Project Scope\nThe subject matter of this Contract is the development work commissioned by Party A to Party B with respect to {'{{'}project_name{'}}'}."
      },
      "detail": {
        "name": "Software Development Services Contract",
        "description": "Service contract template for software development projects, covering project scope, deliverables, payment terms and other clauses",
        "content": "<h3>Chapter 1 Project Scope</h3><p>The subject matter of this Contract is the software system development commissioned by Party A to Party B, including requirements analysis, system design, coding, testing and deployment.</p><h3>Chapter 2 Contract Amount</h3><p>The total contract amount is RMB <strong>{'{{'}amount{'}}'}</strong> (in words: <strong>{'{{'}amount_chinese{'}}'}</strong>).</p><h3>Chapter 3 Payment Terms</h3><p>Party A shall pay Party B in three installments:</p><p>1. Within 5 business days after the Contract is signed, 30% of the contract amount as an advance payment;</p><p>2. Within 5 business days after the system goes live and passes acceptance, 50% of the contract amount;</p><p>3. Within 5 business days after the warranty period expires, the remaining 20%.</p><h3>Chapter 4 Rights and Obligations of Both Parties</h3><p><strong>Party A's rights and obligations:</strong></p><p>1. Pay the contract amount on time;</p><p>2. Cooperate with Party B in requirements confirmation and acceptance;</p><p>3. Provide necessary project coordinators.</p><p><strong>Party B's rights and obligations:</strong></p><p>1. Complete the software development work as agreed in the Contract;</p><p>2. Ensure that software quality meets industry standards;</p><p>3. Provide necessary technical documentation and training.</p>",
        "fileName": "Software Development Services Contract Template.docx",
        "logCreate": "Template created",
        "logUpload": "Attachment uploaded",
        "logUpdate": "Content updated",
        "logUserZhang": "Zhang San, Legal Department",
        "logUserLi": "Li Si, Legal Department"
      }
    }
  }
}
