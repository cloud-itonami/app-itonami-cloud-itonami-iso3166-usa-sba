export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-sba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sbacertificationcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaSba" as const;
export const ONTOLOGY_DISPLAY_NAME = "SBA Set-Aside & Socio-Economic Certification Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Small Business Administration certification programmes (8(a), HUBZone, WOSB, SDVOSB) and size-standard eligibility under 13 CFR chapter I." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sba-certification-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SocioEconomicProgramme": "entityId",
  "SizeStandardRule": "entityId",
  "CertificationApplication": "entityId",
  "RegulatoryCitation": "entityId",
  "ProcurementOpportunity": "entityId",
  "ComplianceAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-citation-against-ecfr": {
    "objectType": "RegulatoryCitation",
    "primaryKey": "entityId"
  },
  "assess-size-standard-eligibility": {
    "objectType": "CertificationApplication",
    "primaryKey": "entityId"
  },
  "submit-certification-application": {
    "objectType": "CertificationApplication",
    "primaryKey": "entityId"
  },
  "close-procurement-opportunity": {
    "objectType": "ProcurementOpportunity",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "ComplianceAuditEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
