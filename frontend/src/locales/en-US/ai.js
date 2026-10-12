// en-US - ai
export default {
  "ai": {
    "title": "AI Assistant",
    "desc": "Intelligent contract review and analysis",
    "review": "AI Review",
    "history": "Review History",
    "riskAnalysis": "Risk Analysis",
    "complianceCheck": "Compliance Check",
    "suggestions": "Recommendations",
    "riskLevel": "Risk Level",
    "high": "High Risk",
    "medium": "Medium Risk",
    "low": "Low Risk",
    "pendingAssessment": "Pending assessment",
    "inputPlaceholder": "Enter contract content or upload a contract file...",
    "startReview": "Start Review",
    "reviewing": "Reviewing...",
    "reviewResult": "Review Result",
    "noResult": "No review results yet",
    "uploadFile": "Upload File",
    "dragDrop": "or drag and drop a file here",
    "supportedFormats": "Supports .docx, .pdf and .txt",
    "historyList": "Review History",
    "noHistory": "No review records yet",
    "reviewPage": {
      "title": "AI-Powered Contract Review",
      "desc": "Analyze contract risks intelligently and receive professional revision recommendations",
      "tabs": {
        "text": "Text Input",
        "word": "Upload Word",
        "pdf": "Upload PDF"
      },
      "contractContent": "Contract Content",
      "contractNo": "Contract No. (Optional)",
      "contractNoPlaceholder": "Enter the contract number",
      "contractType": "Contract Type",
      "contractTypePlaceholder": "Select a contract type",
      "contractTypes": {
        "purchase": "Purchase Contract",
        "service": "Service Contract",
        "rental": "Lease Contract",
        "labor": "Employment Contract",
        "other": "Other"
      },
      "focusPoints": "Key Focus Areas (Optional)",
      "focusPointsPlaceholder": "Specify the areas you would like the AI to focus on, separated by commas, e.g. liability for breach, payment terms",
      "focusPointsHint": "Examples: liability for breach, payment terms, dispute resolution, intellectual property",
      "contractBody": "Contract Body",
      "contractBodyPlaceholder": "Paste the contract text here. The AI will automatically identify risk points and provide revision recommendations...",
      "startReview": "Start AI Review",
      "analyzing": "Analyzing...",
      "word": {
        "title": "Word Document Review",
        "uploadText": "Click to upload a Word document",
        "uploadHint": "Supports .docx and .doc",
        "addComments": "Add comments in Word",
        "highlightIssues": "Highlight risky clauses",
        "startReview": "Start AI Review and Add Comments",
        "commentInfo": "Once the review is complete, the AI will add its recommendations as comments in the Word document",
        "reportFileName": "_review-report.docx"
      },
      "pdf": {
        "title": "PDF Document Review",
        "uploadText": "Click to upload a PDF document",
        "uploadHint": "Supports .pdf"
      },
      "tips": {
        "title": "Tips",
        "item1": "Paste the contract text for AI-powered analysis",
        "item2": "The AI identifies potential legal risks and compliance issues",
        "item3": "Provides targeted recommendations to help improve contract clauses",
        "item4": "Supports analysis of both Chinese and English contracts"
      },
      "issueCount": "{count} risk item(s) identified",
      "noIssues": "No risk items identified",
      "suggestions": "Overall Recommendations",
      "empty": {
        "title": "Awaiting Analysis",
        "line1": "Enter the contract content on the left",
        "line2": "to start the AI-powered review"
      },
      "riskDesc": {
        "high": "Multiple risk points identified; careful revision is recommended",
        "medium": "Some risk points identified; moderate refinement is recommended",
        "low": "Low risk; the clauses are reasonably sound"
      },
      "severity": {
        "high": "Critical",
        "medium": "Moderate",
        "low": "Minor"
      },
      "messages": {
        "contentRequired": "Please enter the contract content",
        "reviewComplete": "AI review completed",
        "reviewFailed": "AI review failed. Please try again.",
        "invalidWordFile": "Please upload a Word file in .docx or .doc format",
        "fileTooLarge": "The file size must not exceed 10 MB",
        "uploadSuccess": "File uploaded successfully: {name}",
        "invalidPdfFile": "Please upload a PDF file",
        "pdfUploadSuccess": "PDF file uploaded successfully",
        "pdfRequired": "Please upload a PDF document first",
        "pdfReviewComplete": "PDF document review completed",
        "reviewFailedRetry": "Review failed. Please try again.",
        "wordRequired": "Please upload a Word document first",
        "wordReviewComplete": "Review completed! A Word document with the review report has been generated"
      }
    },
    "historyPage": {
      "desc": "View past AI review records",
      "searchPlaceholder": "Contract No. / Contract Name",
      "reviewerPlaceholder": "Reviewer",
      "reviewerOptions": {
        "ai": "AI Review",
        "zhangSan": "Zhang San",
        "liSi": "Li Si"
      },
      "columns": {
        "contractNo": "Contract No.",
        "contractType": "Contract Type",
        "focusPoints": "Focus Areas",
        "reviewTime": "Review Time",
        "reviewer": "Reviewer"
      },
      "downloadReport": "Download Report",
      "detailTitle": "Review Details",
      "contractName": "Contract Name",
      "risksFound": "Identified Risks ({count})",
      "suggestionLabel": "Recommendation:",
      "downloadWordReport": "Download Word Report",
      "defaultTitle": "Contract Review",
      "messages": {
        "fetchFailed": "Failed to retrieve data",
        "downloading": "Downloading the review report for {contractNo}..."
      }
    }
  }
}
