export const initialComplianceActions = [
  {
    id: 1,
    certificationId: 3,
    title: "APEDA Registration Renewal",
    description: "Requires updated audit report from Q3.",
    type: "renewal",
    dueDate: "2027-01-12",
    status: "Pending",
    documents: [],
    requiredDocuments: [
      "Updated audit report",
      "Existing registration certificate",
    ],
  },
  {
    id: 2,
    certificationId: null,
    title: "Phytosanitary Certificate - Batch #882",
    description: "Missing laboratory clearance for EU export.",
    type: "missing",
    dueDate: "2026-12-20",
    status: "Pending",
    documents: [],
    requiredDocuments: [
      "Laboratory clearance report",
      "Batch inspection report",
    ],
  },
];