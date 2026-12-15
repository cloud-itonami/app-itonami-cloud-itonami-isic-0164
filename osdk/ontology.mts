import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0164 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeedLot = defineObject({
  apiName: "SeedLot",
  displayName: "Seed Lot",
  pluralDisplayName: "Seed Lots",
  description: "A single incoming seed lot received at the processing facility, tracked from intake through grading and shipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    cropSpecies: str(),
    originFieldId: str(),
    intakeTimestamp: ts(),
    grossWeightKg: dbl(),
    moisturePercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingBatch = defineObject({
  apiName: "ProcessingBatch",
  displayName: "Processing Batch",
  pluralDisplayName: "Processing Batchs",
  description: "A batch of seed lots undergoing a specific processing stage (cleaning, scalping, grading, or testing).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    stageName: str(),
    equipmentId: str(),
    startedAt: ts(),
    completedAt: ts(),
    operatorBadgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityAssessment = defineObject({
  apiName: "QualityAssessment",
  displayName: "Quality Assessment",
  pluralDisplayName: "Quality Assessments",
  description: "A quality evaluation record for a seed lot covering germination rate, purity, moisture, and seed-borne disease testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentCode: str(),
    germinationRatePercent: dbl(),
    purityPercent: dbl(),
    moisturePercent: dbl(),
    diseaseDetected: bool(),
    testedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceRecord = defineObject({
  apiName: "EquipmentMaintenanceRecord",
  displayName: "Equipment Maintenance Record",
  pluralDisplayName: "Equipment Maintenance Records",
  description: "A maintenance record for processing equipment such as scalpers, gravity tables, screens, or germinators.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maintenanceCode: str(),
    equipmentType: str(),
    maintenanceType: str(),
    scheduledAt: ts(),
    completedAt: ts(),
    technicianBadgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertifiedSeedShipment = defineObject({
  apiName: "CertifiedSeedShipment",
  displayName: "Certified Seed Shipment",
  pluralDisplayName: "Certified Seed Shipments",
  description: "A shipment record for certified seed lots destined for propagation (planting), including logistics and regulatory documentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentCode: str(),
    destinationFacilityId: str(),
    totalWeightKg: dbl(),
    shippedAt: ts(),
    certificationRef: str(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only audit record capturing governance decisions, advisory outputs, and operational events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryHash: str(),
    eventType: str(),
    recordedAt: ts(),
    actorIdentity: str(),
    payloadDigest: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSeedLotContainsBatch = defineLink({
  apiName: "seedLotContainsBatch",
  one: {
    object: objSeedLot,
    metadata: {
      apiName: "processingBatches",
      displayName: "processingBatches",
      pluralDisplayName: "processingBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingBatch,
    metadata: {
      apiName: "parentSeedLot",
      displayName: "parentSeedLot",
      pluralDisplayName: "parentSeedLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchProducesAssessment = defineLink({
  apiName: "batchProducesAssessment",
  one: {
    object: objProcessingBatch,
    metadata: {
      apiName: "qualityAssessments",
      displayName: "qualityAssessments",
      pluralDisplayName: "qualityAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityAssessment,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentCertifiesShipment = defineLink({
  apiName: "assessmentCertifiesShipment",
  one: {
    object: objQualityAssessment,
    metadata: {
      apiName: "certifiedShipments",
      displayName: "certifiedShipments",
      pluralDisplayName: "certifiedShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertifiedSeedShipment,
    metadata: {
      apiName: "parentAssessment",
      displayName: "parentAssessment",
      pluralDisplayName: "parentAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentMaintainedByRecord = defineLink({
  apiName: "equipmentMaintainedByRecord",
  one: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "relatedBatches",
      displayName: "relatedBatches",
      pluralDisplayName: "relatedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingBatch,
    metadata: {
      apiName: "parentMaintenanceRecord",
      displayName: "parentMaintenanceRecord",
      pluralDisplayName: "parentMaintenanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsEvent = defineLink({
  apiName: "ledgerRecordsEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedSeedLots",
      displayName: "auditedSeedLots",
      pluralDisplayName: "auditedSeedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeedLot,
    metadata: {
      apiName: "parentLedgerEntry",
      displayName: "parentLedgerEntry",
      pluralDisplayName: "parentLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSeedLotIntake = defineCreateObjectAction({
  objectType: objSeedLot,
  apiName: "register-seed-lot-intake",
  displayName: "Register Seed Lot Intake",
  description: "Registers a new seed lot at the facility upon physical receipt, recording weight, moisture, and origin data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    cropSpecies: reqStr(),
    originFieldId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProcessingBatch = defineCreateObjectAction({
  objectType: objProcessingBatch,
  apiName: "initiate-processing-batch",
  displayName: "Initiate Processing Batch",
  description: "Creates a new processing batch for a seed lot, assigning equipment and scheduling the next processing stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    stageName: reqStr(),
    equipmentId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitQualityAssessment = defineCreateObjectAction({
  objectType: objQualityAssessment,
  apiName: "submit-quality-assessment",
  displayName: "Submit Quality Assessment",
  description: "Records lab results for germination rate, purity, moisture, and disease testing on a seed lot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentCode: reqStr(),
    germinationRatePercent: reqDbl(),
    purityPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Schedules preventive, corrective, or calibration maintenance for a piece of processing equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maintenanceCode: reqStr(),
    equipmentType: reqStr(),
    maintenanceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchCertifiedShipment = defineCreateObjectAction({
  objectType: objCertifiedSeedShipment,
  apiName: "dispatch-certified-shipment",
  displayName: "Dispatch Certified Shipment",
  description: "Dispatches a certified seed shipment to a propagation facility after all quality assessments pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentCode: reqStr(),
    destinationFacilityId: reqStr(),
    totalWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger recording a governance decision, advisory output, or state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryHash: reqStr(),
    eventType: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
