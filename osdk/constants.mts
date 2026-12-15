export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-831-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.railsignalcrewcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Railway Brake, Signal and Switch Operator Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8312: a governor-gated actor that coordinates administrative and logistics scheduling for railway brake, signal and switch operators, managing service records, crew rosters and ma" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rail-signal-crew-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceRecord": "entityId",
  "CrewRoster": "entityId",
  "MaintenanceOrder": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "OperatorCredential": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "publish-crew-roster": {
    "objectType": "CrewRoster",
    "primaryKey": "entityId"
  },
  "verify-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  },
  "block-governor-proposal": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-operator-eligibility": {
    "objectType": "OperatorCredential",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
