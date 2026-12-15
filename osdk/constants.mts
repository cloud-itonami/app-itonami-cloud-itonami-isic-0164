export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0164" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-016-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seedprocessingpropagationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0164" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seed Processing for Propagation Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of seed-processing-for-propagation facility operations from lot intake through certified-seed shipment, with sealed LLM advisory, independent Governor e" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/seed-processing-propagation-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeedLot": "entityId",
  "ProcessingBatch": "entityId",
  "QualityAssessment": "entityId",
  "EquipmentMaintenanceRecord": "entityId",
  "CertifiedSeedShipment": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-seed-lot-intake": {
    "objectType": "SeedLot",
    "primaryKey": "entityId"
  },
  "initiate-processing-batch": {
    "objectType": "ProcessingBatch",
    "primaryKey": "entityId"
  },
  "submit-quality-assessment": {
    "objectType": "QualityAssessment",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "entityId"
  },
  "dispatch-certified-shipment": {
    "objectType": "CertifiedSeedShipment",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
