export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8143" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-814-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.paperproductsconvertingschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8143" as const;
export const ONTOLOGY_DISPLAY_NAME = "Paper Products Machine Operators Plant Scheduling and Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8143 paper products machine operators covering plant scheduling, crew task management, supply coordination, and governor-gated decision records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/paper-products-converting-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PaperConvertingPlant": "entityId",
  "MachineOperatorCrew": "entityId",
  "ConvertingTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecisionRecord": "entityId",
  "PhysicsMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-converting-task": {
    "objectType": "ConvertingTask",
    "primaryKey": "entityId"
  },
  "complete-converting-task": {
    "objectType": "ConvertingTask",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  },
  "log-physics-measurement": {
    "objectType": "PhysicsMeasurement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
