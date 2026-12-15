export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6611-cryptoexchange" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-661-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cryptoexchangeisic6611" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6611Crypto" as const;
export const ONTOLOGY_DISPLAY_NAME = "Incident-Proof Crypto-Asset Exchange" as const;
export const ONTOLOGY_SUMMARY = "Full-reserve, spot-only crypto-asset exchange ontology covering ledger, matching, custody, solvency, and attestation domains under ISIC 6611 governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cryptoexchange-isic-6611-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LedgerEntry": "entryId",
  "OrderBook": "bookId",
  "CustodyVault": "vaultId",
  "SolvencySnapshot": "snapshotId",
  "AttestationRecord": "attestId",
  "GovernancePhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entryId"
  },
  "evaluate-solvency-kernel": {
    "objectType": "SolvencySnapshot",
    "primaryKey": "snapshotId"
  },
  "publish-attestation": {
    "objectType": "AttestationRecord",
    "primaryKey": "attestId"
  },
  "transition-governance-phase": {
    "objectType": "GovernancePhase",
    "primaryKey": "phaseId"
  },
  "audit-custody-vault": {
    "objectType": "CustodyVault",
    "primaryKey": "vaultId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
