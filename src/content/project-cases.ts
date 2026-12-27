export type ProjectLocale = "en" | "zh";
export const illustrationLabel = { zh: "任务样例", en: "Sample task" };
export const paymentLedger = [
  {
    id: "P-01",
    department: "Operations",
    vendor: "Orion",
    invoice: "INV-121",
    amountCents: 125000,
  },
  {
    id: "P-02",
    department: "Operations",
    vendor: "Vale",
    invoice: "INV-122",
    amountCents: 260000,
  },
  {
    id: "P-03",
    department: "Technology",
    vendor: "Orion",
    invoice: "INV-123",
    amountCents: 310000,
  },
  {
    id: "P-04",
    department: "Operations",
    vendor: "Orion",
    invoice: "INV-121",
    amountCents: 125000,
  },
  {
    id: "P-05",
    department: "Technology",
    vendor: "Lumen",
    invoice: "INV-124",
    amountCents: 580000,
  },
  {
    id: "P-06",
    department: "Finance",
    vendor: "Vale",
    invoice: "INV-125",
    amountCents: 95000,
  },
] as const;
export const renewal = {
  approvedCents: 7200000,
  revisedCents: 8900000,
  thresholdPercent: 10,
  authorizationDate: "2026-05-05",
  renewalStart: "2026-07-01",
  changeRecordDate: "2026-07-08",
  serviceStart: "2026-07-03",
  signatureDate: "2026-07-06",
  policyEffective: "2026-01-01",
} as const;
export const sourceFields = [
  "claim_id",
  "source_id",
  "publication_date",
  "source_title",
  "source_location",
  "retrievable_reference",
  "checked_as_of",
] as const;
