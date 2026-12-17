import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSocioEconomicProgramme = defineObject({
  apiName: "SocioEconomicProgramme",
  displayName: "Socio-Economic Programme",
  pluralDisplayName: "Socio-Economic Programmes",
  description: "A specific SBA set-aside or certification programme such as 8(a), HUBZone, WOSB, or SDVOSB, governed by a distinct CFR part.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programmeCode: str(),
    programmeName: str(),
    cfrPart: str(),
    isActive: bool(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSizeStandardRule = defineObject({
  apiName: "SizeStandardRule",
  displayName: "Size Standard Rule",
  pluralDisplayName: "Size Standard Rules",
  description: "A size-standard determination rule under 13 CFR part 121 that gates eligibility for downstream programmes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    naicsCode: str(),
    employeeThreshold: int(),
    revenueThreshold: dbl(),
    effectiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationApplication = defineObject({
  apiName: "CertificationApplication",
  displayName: "Certification Application",
  pluralDisplayName: "Certification Applications",
  description: "An application filed by an entity seeking certification under a specific SBA socio-economic programme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    applicationDate: ts(),
    status: str(),
    certificationLevel: str(),
    isEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryCitation = defineObject({
  apiName: "RegulatoryCitation",
  displayName: "Regulatory Citation",
  pluralDisplayName: "Regulatory Citations",
  description: "A verified citation into 13 CFR chapter I with byte-exact label from the eCFR versioner API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cfrPath: str(),
    labelDescription: str(),
    verifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOpportunity = defineObject({
  apiName: "ProcurementOpportunity",
  displayName: "Procurement Opportunity",
  pluralDisplayName: "Procurement Opportunitys",
  description: "A federal procurement opportunity that is set aside for or restricted to a specific socio-economic category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    opportunityId: str(),
    setAsideCategory: str(),
    estimatedValue: dbl(),
    postingDate: ts(),
    isClosed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditEntry = defineObject({
  apiName: "ComplianceAuditEntry",
  displayName: "Compliance Audit Entry",
  pluralDisplayName: "Compliance Audit Entrys",
  description: "An immutable audit-ledger entry recording a compliance check or certification decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditTimestamp: ts(),
    actorId: str(),
    outcome: str(),
    notes: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProgrammeGovernsApplication = defineLink({
  apiName: "programmeGovernsApplication",
  one: {
    object: objSocioEconomicProgramme,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationApplication,
    metadata: {
      apiName: "governingProgramme",
      displayName: "governingProgramme",
      pluralDisplayName: "governingProgramme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSizeStandardGatesProgramme = defineLink({
  apiName: "sizeStandardGatesProgramme",
  one: {
    object: objSizeStandardRule,
    metadata: {
      apiName: "gatedProgrammes",
      displayName: "gatedProgrammes",
      pluralDisplayName: "gatedProgrammes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocioEconomicProgramme,
    metadata: {
      apiName: "gatingRule",
      displayName: "gatingRule",
      pluralDisplayName: "gatingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitationSupportsProgramme = defineLink({
  apiName: "citationSupportsProgramme",
  one: {
    object: objRegulatoryCitation,
    metadata: {
      apiName: "supportingProgrammes",
      displayName: "supportingProgrammes",
      pluralDisplayName: "supportingProgrammes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocioEconomicProgramme,
    metadata: {
      apiName: "citedProgramme",
      displayName: "citedProgramme",
      pluralDisplayName: "citedProgramme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOpportunityTargetsProgramme = defineLink({
  apiName: "opportunityTargetsProgramme",
  one: {
    object: objProcurementOpportunity,
    metadata: {
      apiName: "targetedProgrammes",
      displayName: "targetedProgrammes",
      pluralDisplayName: "targetedProgrammes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocioEconomicProgramme,
    metadata: {
      apiName: "targetingOpportunities",
      displayName: "targetingOpportunities",
      pluralDisplayName: "targetingOpportunities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditRecordsApplication = defineLink({
  apiName: "auditRecordsApplication",
  one: {
    object: objComplianceAuditEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationApplication,
    metadata: {
      apiName: "auditedApplication",
      displayName: "auditedApplication",
      pluralDisplayName: "auditedApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCitationAgainstEcfr = defineCreateObjectAction({
  objectType: objRegulatoryCitation,
  apiName: "verify-citation-against-ecfr",
  displayName: "Verify Citation Against eCFR",
  description: "Re-fetches the official eCFR versioner API and confirms the byte-exact label_description for a citation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cfrPath: reqStr(),
    labelDescription: reqStr(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessSizeStandardEligibility = defineCreateObjectAction({
  objectType: objCertificationApplication,
  apiName: "assess-size-standard-eligibility",
  displayName: "Assess Size Standard Eligibility",
  description: "Evaluates an application against the applicable size-standard rules under 13 CFR part 121 and updates the isEligible flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    applicationDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitCertificationApplication = defineCreateObjectAction({
  objectType: objCertificationApplication,
  apiName: "submit-certification-application",
  displayName: "Submit Certification Application",
  description: "Creates a new certification application record and sets its initial status to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    applicationDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseProcurementOpportunity = defineCreateObjectAction({
  objectType: objProcurementOpportunity,
  apiName: "close-procurement-opportunity",
  displayName: "Close Procurement Opportunity",
  description: "Marks a procurement opportunity as closed and records the closure timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    opportunityId: reqStr(),
    setAsideCategory: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objComplianceAuditEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable audit entry linked to a certification application, enforcing append-only semantics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditTimestamp: reqTs(),
    actorId: reqStr(),
    outcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
