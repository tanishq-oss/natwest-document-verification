// src/mocks/mockData.ts

import {
  InitialData,
  ProcessingStage,
  DocumentResult,
  ResultWarning,
  ResultError,
  ExtractedDataField,
} from "../types";

export const mockInitialData: InitialData = {
  user: {
    id: "usr_123456",
    firstName: "James",
    lastName: "Anderson",
    email: "james.anderson@email.com",
    applicationId: "APP-2024-001234",
  },
  documentTypes: [
    {
      id: "proof_of_identity",
      name: "Proof of Identity",
      description: "Government-issued identification document",
      icon: "user-check",
      requiredDocuments: [
        {
          id: "passport",
          name: "Passport",
          description: "Valid passport with photo page",
          allowedFormats: ["image/jpeg", "image/png", "application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: true,
          requiredPages: [
            {
              id: "front",
              name: "Photo Page",
              description: "Page with your photo and details",
            },
            {
              id: "back",
              name: "Back Page",
              description: "Page with machine readable zone",
            },
          ],
        },
        {
          id: "driving_license",
          name: "Driving License",
          description: "Valid UK driving license",
          allowedFormats: ["image/jpeg", "image/png", "application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: true,
          requiredPages: [
            { id: "front", name: "Front Side", description: "Side with photo" },
            { id: "back", name: "Back Side", description: "Side with address" },
          ],
        },
        {
          id: "national_id",
          name: "National ID Card",
          description: "Valid national identification card",
          allowedFormats: ["image/jpeg", "image/png"],
          maxSizeInMB: 5,
          requiresMultiplePages: false,
        },
      ],
    },
    {
      id: "proof_of_address",
      name: "Proof of Address",
      description: "Document showing your current residential address",
      icon: "home",
      requiredDocuments: [
        {
          id: "utility_bill",
          name: "Utility Bill",
          description: "Recent utility bill (within 3 months)",
          allowedFormats: ["image/jpeg", "image/png", "application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "bank_statement",
          name: "Bank Statement",
          description: "Recent bank statement (within 3 months)",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "council_tax",
          name: "Council Tax Bill",
          description: "Current year council tax bill",
          allowedFormats: ["image/jpeg", "image/png", "application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "tenancy_agreement",
          name: "Tenancy Agreement",
          description: "Current signed tenancy agreement",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 15,
          requiresMultiplePages: false,
        },
      ],
    },
    {
      id: "proof_of_income",
      name: "Proof of Income",
      description: "Document verifying your income",
      icon: "banknote",
      requiredDocuments: [
        {
          id: "payslip",
          name: "Payslip",
          description: "Recent payslip (within 3 months)",
          allowedFormats: ["image/jpeg", "image/png", "application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "employment_letter",
          name: "Employment Letter",
          description: "Letter from employer confirming employment",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "tax_return",
          name: "Tax Return (SA302)",
          description: "HMRC tax calculation",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "p60",
          name: "P60 Form",
          description: "End of year tax certificate from employer",
          allowedFormats: ["image/jpeg", "image/png", "application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
      ],
    },
    {
      id: "business_documents",
      name: "Business Documents",
      description: "Documents for business account applications",
      icon: "building",
      requiredDocuments: [
        {
          id: "certificate_of_incorporation",
          name: "Certificate of Incorporation",
          description: "Companies House certificate",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "memorandum_of_association",
          name: "Memorandum of Association",
          description: "Company formation document",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 15,
          requiresMultiplePages: false,
        },
        {
          id: "articles_of_association",
          name: "Articles of Association",
          description: "Company rules and regulations document",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 15,
          requiresMultiplePages: false,
        },
        {
          id: "business_bank_statement",
          name: "Business Bank Statement",
          description: "Recent business account statement",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
      ],
    },
    {
      id: "tax_documents",
      name: "Tax Documents",
      description: "Tax-related documentation",
      icon: "receipt",
      requiredDocuments: [
        {
          id: "tax_certificate",
          name: "Tax Certificate",
          description: "Annual tax certificate",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "vat_certificate",
          name: "VAT Registration Certificate",
          description: "HMRC VAT certificate",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
        {
          id: "corporation_tax",
          name: "Corporation Tax Return",
          description: "Latest CT600 form",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
      ],
    },
    {
      id: "additional_documents",
      name: "Additional Documents",
      description: "Any additional supporting documents",
      icon: "file-plus",
      requiredDocuments: [
        {
          id: "selfie",
          name: "Selfie with ID",
          description: "Photo of yourself holding your ID",
          allowedFormats: ["image/jpeg", "image/png"],
          maxSizeInMB: 5,
          requiresMultiplePages: false,
        },
        {
          id: "signature",
          name: "Signature Sample",
          description: "Clear image of your signature",
          allowedFormats: ["image/jpeg", "image/png"],
          maxSizeInMB: 2,
          requiresMultiplePages: false,
        },
        {
          id: "cover_letter",
          name: "Cover Letter",
          description: "Supporting letter explaining your application",
          allowedFormats: ["application/pdf"],
          maxSizeInMB: 5,
          requiresMultiplePages: false,
        },
        {
          id: "other",
          name: "Other Document",
          description: "Any other relevant document",
          allowedFormats: ["image/jpeg", "image/png", "application/pdf"],
          maxSizeInMB: 10,
          requiresMultiplePages: false,
        },
      ],
    },
  ],
  processingStageTemplates: [
    {
      id: "ingestion",
      name: "Ingestion",
      description: "Uploading and storing document securely",
      order: 1,
    },
    {
      id: "extraction",
      name: "Extraction",
      description: "Extracting text and data using OCR technology",
      order: 2,
    },
    {
      id: "classification",
      name: "Classification",
      description: "Identifying and classifying document type",
      order: 3,
    },
    {
      id: "validation",
      name: "Validation",
      description: "Validating document format and required fields",
      order: 4,
    },
    {
      id: "quality_check",
      name: "Quality Check",
      description: "Assessing image quality and readability",
      order: 5,
    },
    {
      id: "fraud_detection",
      name: "Fraud Detection",
      description: "Analyzing document for signs of tampering or fraud",
      order: 6,
    },
    {
      id: "verification",
      name: "Verification",
      description: "Final verification and confidence scoring",
      order: 7,
    },
  ],
};

// Simulated processing stages progression
export const simulateProcessingStages = (
  documentId: string,
): Promise<ProcessingStage[]> => {
  return new Promise((resolve) => {
    const stages: ProcessingStage[] =
      mockInitialData.processingStageTemplates.map((template) => ({
        id: template.id,
        name: template.name,
        description: template.description,
        status: "pending",
      }));
    resolve(stages);
  });
};

// Possible warnings by category
const warningMessages: Record<string, ResultWarning[]> = {
  quality: [
    {
      code: "QUALITY_LOW",
      message: "Document edges not fully visible",
      details:
        "The document appears to be cropped or the edges are not clearly visible. This may affect the verification accuracy. Please ensure the entire document is visible in the uploaded image.",
    },
    {
      code: "RESOLUTION_LOW",
      message: "Image resolution is below recommended",
      details:
        "For best results, please upload images with at least 300 DPI resolution. Low resolution may affect text extraction accuracy.",
    },
    {
      code: "BLUR_DETECTED",
      message: "Image appears slightly blurred",
      details:
        "Some areas of the document appear blurred which may affect text extraction. Consider re-uploading a clearer image.",
    },
    {
      code: "GLARE_DETECTED",
      message: "Glare or reflection detected",
      details:
        "A small area of the document shows glare or reflection which may affect text extraction accuracy. Try photographing in diffused lighting.",
    },
    {
      code: "SKEW_DETECTED",
      message: "Document appears tilted",
      details:
        "The document image appears to be at an angle. While we have corrected this automatically, uploading a straight image may improve accuracy.",
    },
  ],
  extraction: [
    {
      code: "PARTIAL_EXTRACTION",
      message: "Some text could not be extracted clearly",
      details:
        "Certain areas of the document had text that could not be read with high confidence. Manual review may be required.",
    },
    {
      code: "HANDWRITING_DETECTED",
      message: "Handwritten text detected",
      details:
        "Handwritten portions of the document may not be extracted accurately. Please verify the extracted data.",
    },
    {
      code: "FADED_TEXT",
      message: "Faded or low contrast text detected",
      details:
        "Some text on the document appears faded or has low contrast with the background, which may affect extraction accuracy.",
    },
  ],
  authenticity: [
    {
      code: "FONT_INCONSISTENCY",
      message: "Minor font inconsistency detected",
      details:
        "Some text appears to have slight font variations. This could be due to document scanning quality or compression artifacts.",
    },
    {
      code: "PATTERN_ANOMALY",
      message: "Unusual pattern detected",
      details:
        "An unusual pattern was detected in the document background. This is flagged for manual review but may be due to scanning artifacts.",
    },
    {
      code: "SECURITY_FEATURES_UNCLEAR",
      message: "Security features not clearly visible",
      details:
        "Some security features of the document could not be clearly verified. This may be due to image quality.",
    },
  ],
  validation: [
    {
      code: "DATE_FORMAT_INCONSISTENT",
      message: "Date format inconsistency",
      details:
        "The date format on the document varies from expected standard. Please verify the dates are correct.",
    },
    {
      code: "EXPIRY_APPROACHING",
      message: "Document expiry approaching",
      details:
        "This document will expire within the next 3 months. You may need to provide an updated document.",
    },
    {
      code: "FIELD_MISMATCH",
      message: "Minor field mismatch detected",
      details:
        "Some extracted fields show minor differences from expected values. Please verify the information.",
    },
  ],
};

// Possible errors
const errorMessages: ResultError[] = [
  {
    code: "DOCUMENT_EXPIRED",
    message: "Document has expired",
    details:
      "The document you uploaded has passed its expiry date. Please upload a valid, non-expired document.",
  },
  {
    code: "TAMPERING_DETECTED",
    message: "Potential document tampering detected",
    details:
      "Our fraud detection system has identified potential signs of document manipulation. This document cannot be accepted.",
  },
  {
    code: "UNREADABLE_DOCUMENT",
    message: "Document content is unreadable",
    details:
      "We could not extract sufficient information from this document. Please upload a clearer image.",
  },
  {
    code: "WRONG_DOCUMENT_TYPE",
    message: "Incorrect document type",
    details:
      "The uploaded document does not match the selected document type. Please check and upload the correct document.",
  },
  {
    code: "INCOMPLETE_DOCUMENT",
    message: "Document appears incomplete",
    details:
      "The document appears to be missing required information or pages. Please upload the complete document.",
  },
];

// Extracted data templates for different document types
const extractedDataTemplates: Record<string, ExtractedDataField[]> = {
  passport: [
    {
      fieldName: "fullName",
      fieldLabel: "Full Name",
      extractedValue: "James Robert Anderson",
      actualValue: "James Robert Anderson",
      confidence: 98,
      isSensitive: false,
    },
    {
      fieldName: "dateOfBirth",
      fieldLabel: "Date of Birth",
      extractedValue: "15/03/1985",
      actualValue: "15/03/1985",
      confidence: 96,
      isSensitive: true,
    },
    {
      fieldName: "passportNumber",
      fieldLabel: "Passport Number",
      extractedValue: "533456789",
      actualValue: "533456789",
      confidence: 99,
      isSensitive: true,
    },
    {
      fieldName: "nationality",
      fieldLabel: "Nationality",
      extractedValue: "BRITISH CITIZEN",
      actualValue: "BRITISH CITIZEN",
      confidence: 99,
      isSensitive: false,
    },
    {
      fieldName: "expiryDate",
      fieldLabel: "Expiry Date",
      extractedValue: "20/05/2028",
      actualValue: "20/05/2028",
      confidence: 97,
      isSensitive: false,
    },
    {
      fieldName: "issueDate",
      fieldLabel: "Issue Date",
      extractedValue: "21/05/2018",
      actualValue: "21/05/2018",
      confidence: 97,
      isSensitive: false,
    },
    {
      fieldName: "placeOfBirth",
      fieldLabel: "Place of Birth",
      extractedValue: "LONDON",
      actualValue: "LONDON",
      confidence: 95,
      isSensitive: false,
    },
    {
      fieldName: "gender",
      fieldLabel: "Gender",
      extractedValue: "M",
      actualValue: "M",
      confidence: 99,
      isSensitive: false,
    },
    {
      fieldName: "mrz",
      fieldLabel: "MRZ Code",
      extractedValue: "P<GBREXAMPLE<<JAMES<<<<<<<<<<<<<<<<<<<<",
      actualValue: "P<GBREXAMPLE<<JAMES<<<<<<<<<<<<<<<<<<<<",
      confidence: 94,
      isSensitive: true,
    },
  ],
  driving_license: [
    {
      fieldName: "fullName",
      fieldLabel: "Full Name",
      extractedValue: "Mr James R Anderson",
      actualValue: "Mr James R Anderson",
      confidence: 98,
      isSensitive: false,
    },
    {
      fieldName: "dateOfBirth",
      fieldLabel: "Date of Birth",
      extractedValue: "15/03/1985",
      actualValue: "15/03/1985",
      confidence: 96,
      isSensitive: true,
    },
    {
      fieldName: "licenseNumber",
      fieldLabel: "License Number",
      extractedValue: "ANDER803155JR9AB",
      actualValue: "ANDER803155JR9AB",
      confidence: 99,
      isSensitive: true,
    },
    {
      fieldName: "address",
      fieldLabel: "Address",
      extractedValue: "123 HIGH STREET, LONDON, SW1A 1AA",
      actualValue: "123 HIGH STREET, LONDON, SW1A 1AA",
      confidence: 92,
      isSensitive: true,
    },
    {
      fieldName: "validFrom",
      fieldLabel: "Valid From",
      extractedValue: "01/06/2020",
      actualValue: "01/06/2020",
      confidence: 97,
      isSensitive: false,
    },
    {
      fieldName: "validTo",
      fieldLabel: "Valid To",
      extractedValue: "14/03/2030",
      actualValue: "14/03/2030",
      confidence: 97,
      isSensitive: false,
    },
    {
      fieldName: "issueNumber",
      fieldLabel: "Issue Number",
      extractedValue: "01",
      actualValue: "01",
      confidence: 99,
      isSensitive: false,
    },
    {
      fieldName: "categories",
      fieldLabel: "Categories",
      extractedValue: "AM, A, B1, B, f, k, p, q",
      actualValue: "AM, A, B1, B, f, k, p, q",
      confidence: 91,
      isSensitive: false,
    },
  ],
  utility_bill: [
    {
      fieldName: "accountHolder",
      fieldLabel: "Account Holder",
      extractedValue: "James Anderson",
      actualValue: "James Anderson",
      confidence: 97,
      isSensitive: false,
    },
    {
      fieldName: "serviceAddress",
      fieldLabel: "Service Address",
      extractedValue: "123 High Street, London, SW1A 1AA",
      actualValue: "123 High Street, London, SW1A 1AA",
      confidence: 94,
      isSensitive: true,
    },
    {
      fieldName: "billDate",
      fieldLabel: "Bill Date",
      extractedValue: "15/01/2024",
      actualValue: "15/01/2024",
      confidence: 98,
      isSensitive: false,
    },
    {
      fieldName: "accountNumber",
      fieldLabel: "Account Number",
      extractedValue: "1234567890",
      actualValue: "1234567890",
      confidence: 99,
      isSensitive: true,
    },
    {
      fieldName: "amountDue",
      fieldLabel: "Amount Due",
      extractedValue: "£127.45",
      actualValue: "£127.45",
      confidence: 98,
      isSensitive: false,
    },
    {
      fieldName: "provider",
      fieldLabel: "Service Provider",
      extractedValue: "British Gas",
      actualValue: "British Gas",
      confidence: 99,
      isSensitive: false,
    },
  ],
  bank_statement: [
    {
      fieldName: "accountHolder",
      fieldLabel: "Account Holder",
      extractedValue: "Mr James Anderson",
      actualValue: "Mr James Anderson",
      confidence: 98,
      isSensitive: false,
    },
    {
      fieldName: "accountNumber",
      fieldLabel: "Account Number",
      extractedValue: "****4567",
      actualValue: "12344567",
      confidence: 99,
      isSensitive: true,
    },
    {
      fieldName: "sortCode",
      fieldLabel: "Sort Code",
      extractedValue: "12-34-56",
      actualValue: "12-34-56",
      confidence: 99,
      isSensitive: true,
    },
    {
      fieldName: "address",
      fieldLabel: "Address",
      extractedValue: "123 High Street, London, SW1A 1AA",
      actualValue: "123 High Street, London, SW1A 1AA",
      confidence: 93,
      isSensitive: true,
    },
    {
      fieldName: "statementDate",
      fieldLabel: "Statement Date",
      extractedValue: "31/01/2024",
      actualValue: "31/01/2024",
      confidence: 98,
      isSensitive: false,
    },
    {
      fieldName: "openingBalance",
      fieldLabel: "Opening Balance",
      extractedValue: "£4,521.30",
      actualValue: "£4,521.30",
      confidence: 97,
      isSensitive: true,
    },
    {
      fieldName: "closingBalance",
      fieldLabel: "Closing Balance",
      extractedValue: "£5,234.67",
      actualValue: "£5,234.67",
      confidence: 97,
      isSensitive: true,
    },
  ],
  payslip: [
    {
      fieldName: "employeeName",
      fieldLabel: "Employee Name",
      extractedValue: "James Anderson",
      actualValue: "James Anderson",
      confidence: 98,
      isSensitive: false,
    },
    {
      fieldName: "employeeId",
      fieldLabel: "Employee ID",
      extractedValue: "EMP001234",
      actualValue: "EMP001234",
      confidence: 99,
      isSensitive: true,
    },
    {
      fieldName: "employer",
      fieldLabel: "Employer",
      extractedValue: "Acme Corporation Ltd",
      actualValue: "Acme Corporation Ltd",
      confidence: 97,
      isSensitive: false,
    },
    {
      fieldName: "payPeriod",
      fieldLabel: "Pay Period",
      extractedValue: "01/01/2024 - 31/01/2024",
      actualValue: "01/01/2024 - 31/01/2024",
      confidence: 96,
      isSensitive: false,
    },
    {
      fieldName: "grossPay",
      fieldLabel: "Gross Pay",
      extractedValue: "£4,166.67",
      actualValue: "£4,166.67",
      confidence: 98,
      isSensitive: true,
    },
    {
      fieldName: "netPay",
      fieldLabel: "Net Pay",
      extractedValue: "£3,124.56",
      actualValue: "£3,124.56",
      confidence: 98,
      isSensitive: true,
    },
    {
      fieldName: "taxCode",
      fieldLabel: "Tax Code",
      extractedValue: "1257L",
      actualValue: "1257L",
      confidence: 99,
      isSensitive: false,
    },
    {
      fieldName: "niNumber",
      fieldLabel: "NI Number",
      extractedValue: "AB123456C",
      actualValue: "AB123456C",
      confidence: 97,
      isSensitive: true,
    },
  ],
  default: [
    {
      fieldName: "fullName",
      fieldLabel: "Full Name",
      extractedValue: "James Anderson",
      actualValue: "James Anderson",
      confidence: 98,
      isSensitive: false,
    },
    {
      fieldName: "dateOfBirth",
      fieldLabel: "Date of Birth",
      extractedValue: "15/03/1985",
      actualValue: "15/03/1985",
      confidence: 95,
      isSensitive: true,
    },
    {
      fieldName: "documentNumber",
      fieldLabel: "Document Number",
      extractedValue: "123456789",
      actualValue: "123456789",
      confidence: 99,
      isSensitive: true,
    },
    {
      fieldName: "expiryDate",
      fieldLabel: "Expiry Date",
      extractedValue: "20/05/2028",
      actualValue: "20/05/2028",
      confidence: 97,
      isSensitive: false,
    },
    {
      fieldName: "address",
      fieldLabel: "Address",
      extractedValue: "123 High Street, London, SW1A 1AA",
      actualValue: "123 High Street, London, SW1A 1AA",
      confidence: 92,
      isSensitive: true,
    },
    {
      fieldName: "nationality",
      fieldLabel: "Nationality",
      extractedValue: "British",
      actualValue: "British",
      confidence: 99,
      isSensitive: false,
    },
  ],
};

// Helper function to get random items from array
const getRandomItems = <T>(array: T[], count: number): T[] => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// Helper function to get random number between min and max
const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Generate mock result with realistic data
export const generateMockResult = (documentType?: string): DocumentResult => {
  // Generate scores with realistic distribution
  const qualityScore = getRandomNumber(65, 99);
  const authenticityScore = getRandomNumber(70, 99);

  const warnings: ResultWarning[] = [];
  const errors: ResultError[] = [];

  // Determine number of warnings based on quality score
  // Lower quality = more warnings
  let warningCount = 0;
  if (qualityScore < 70) {
    warningCount = getRandomNumber(2, 4);
  } else if (qualityScore < 80) {
    warningCount = getRandomNumber(1, 3);
  } else if (qualityScore < 90) {
    warningCount = getRandomNumber(0, 2);
  } else {
    warningCount = Math.random() > 0.7 ? 1 : 0;
  }

  // Add quality warnings
  if (qualityScore < 85) {
    warnings.push(
      ...getRandomItems(warningMessages.quality, Math.min(warningCount, 2)),
    );
  }

  // Add extraction warnings
  if (Math.random() > 0.6 && warningCount > warnings.length) {
    warnings.push(...getRandomItems(warningMessages.extraction, 1));
  }

  // Add authenticity warnings
  if (
    authenticityScore < 90 &&
    Math.random() > 0.5 &&
    warningCount > warnings.length
  ) {
    warnings.push(...getRandomItems(warningMessages.authenticity, 1));
  }

  // Add validation warnings
  if (Math.random() > 0.7 && warningCount > warnings.length) {
    warnings.push(...getRandomItems(warningMessages.validation, 1));
  }

  // Very small chance of error (for testing)
  // Set to 0 in production, increase for testing
  const errorChance = 0.05; // 5% chance
  if (Math.random() < errorChance) {
    errors.push(...getRandomItems(errorMessages, 1));
  }

  // Determine overall status
  let overallStatus: DocumentResult["overallStatus"] = "verified";
  if (errors.length > 0) {
    overallStatus = "rejected";
  } else if (warnings.length > 0) {
    overallStatus = "warning";
  }

  // Get extracted data based on document type
  const extractedData =
    extractedDataTemplates[documentType || "default"] ||
    extractedDataTemplates.default;

  // Slightly randomize confidence values
  const adjustedExtractedData = extractedData.map((field) => ({
    ...field,
    confidence: Math.min(
      100,
      Math.max(70, field.confidence + getRandomNumber(-5, 5)),
    ),
  }));

  return {
    qualityScore,
    authenticityScore,
    overallStatus,
    warnings,
    errors,
    extractedData: adjustedExtractedData,
  };
};

// Export helper for testing specific scenarios
export const generateTestResult = (
  scenario: "success" | "warning" | "error" | "multiple_warnings",
): DocumentResult => {
  switch (scenario) {
    case "success":
      return {
        qualityScore: 95,
        authenticityScore: 98,
        overallStatus: "verified",
        warnings: [],
        errors: [],
        extractedData: extractedDataTemplates.default,
      };

    case "warning":
      return {
        qualityScore: 78,
        authenticityScore: 92,
        overallStatus: "warning",
        warnings: getRandomItems(warningMessages.quality, 1),
        errors: [],
        extractedData: extractedDataTemplates.default,
      };

    case "multiple_warnings":
      return {
        qualityScore: 72,
        authenticityScore: 85,
        overallStatus: "warning",
        warnings: [
          ...getRandomItems(warningMessages.quality, 2),
          ...getRandomItems(warningMessages.extraction, 1),
        ],
        errors: [],
        extractedData: extractedDataTemplates.default,
      };

    case "error":
      return {
        qualityScore: 45,
        authenticityScore: 60,
        overallStatus: "rejected",
        warnings: getRandomItems(warningMessages.quality, 1),
        errors: getRandomItems(errorMessages, 1),
        extractedData: extractedDataTemplates.default,
      };

    default:
      return generateMockResult();
  }
};
