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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6611-cryptoexchange under ADR-2608130100 and ADR-0093.",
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

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "Append-only event-sourced ledger record representing a balance mutation with no negative balances by construction.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    assetCode: str(),
    quantity: dbl(),
    balanceAfter: dbl(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderBook = defineObject({
  apiName: "OrderBook",
  displayName: "Order Book",
  pluralDisplayName: "Order Books",
  description: "Deterministic price-time matching order book for a single trading pair with maker price rule and self-trade prevention.",
  primaryKeyPropertyApiName: "bookId",
  titlePropertyApiName: "bookId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookId: str(),
    basePair: str(),
    bestBid: dbl(),
    bestAsk: dbl(),
    spreadBps: dbl(),
    lastUpdated: ts(),
    entryId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyVault = defineObject({
  apiName: "CustodyVault",
  displayName: "Custody Vault",
  pluralDisplayName: "Custody Vaults",
  description: "Full-reserve custody vault holding customer assets with dual-control adjustments and fail-closed safety kernel enforcement.",
  primaryKeyPropertyApiName: "vaultId",
  titlePropertyApiName: "vaultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vaultId: str(),
    assetCode: str(),
    totalHeld: dbl(),
    isFullReserve: bool(),
    lastAuditAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSolvencySnapshot = defineObject({
  apiName: "SolvencySnapshot",
  displayName: "Solvency Snapshot",
  pluralDisplayName: "Solvency Snapshots",
  description: "Integer-coded solvency kernel output verifying per-asset attested reserves against customer liabilities.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    assetCode: str(),
    reserveQuantity: dbl(),
    liabilityQuantity: dbl(),
    isSolvent: bool(),
    evaluatedAt: ts(),
    vaultId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "Merkle-sum proof-of-reserve and proof-of-liability record with user inclusion proofs judged by the solvency kernel.",
  primaryKeyPropertyApiName: "attestId",
  titlePropertyApiName: "attestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestId: str(),
    merkleRoot: str(),
    inclusionProof: str(),
    isVerified: bool(),
    publishedAt: ts(),
    snapshotId: str(),
    vaultId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePhase = defineObject({
  apiName: "GovernancePhase",
  displayName: "Governance Phase",
  pluralDisplayName: "Governance Phases",
  description: "Lifecycle phase of the exchange governed by the cryptoexchange.governor keyword façade with fail-closed invariants.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    isActive: bool(),
    enteredAt: ts(),
    exitedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLedgerEntryForOrderBook = defineLink({
  apiName: "ledgerEntryForOrderBook",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "orderBooks",
      displayName: "orderBooks",
      pluralDisplayName: "orderBooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderBook,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkCustodyVaultHeldBySolvency = defineLink({
  apiName: "custodyVaultHeldBySolvency",
  one: {
    object: objCustodyVault,
    metadata: {
      apiName: "solvencySnapshots",
      displayName: "solvencySnapshots",
      pluralDisplayName: "solvencySnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSolvencySnapshot,
    metadata: {
      apiName: "custodyVaults",
      displayName: "custodyVaults",
      pluralDisplayName: "custodyVaults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "vaultId",
});

export const linkSolvencySnapshotAttestedBy = defineLink({
  apiName: "solvencySnapshotAttestedBy",
  one: {
    object: objSolvencySnapshot,
    metadata: {
      apiName: "attestationRecords",
      displayName: "attestationRecords",
      pluralDisplayName: "attestationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "solvencySnapshots",
      displayName: "solvencySnapshots",
      pluralDisplayName: "solvencySnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkGovernancePhaseGovernsOrderBook = defineLink({
  apiName: "governancePhaseGovernsOrderBook",
  one: {
    object: objGovernancePhase,
    metadata: {
      apiName: "orderBooks",
      displayName: "orderBooks",
      pluralDisplayName: "orderBooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderBook,
    metadata: {
      apiName: "governancePhases",
      displayName: "governancePhases",
      pluralDisplayName: "governancePhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkCustodyVaultAuditedByAttestation = defineLink({
  apiName: "custodyVaultAuditedByAttestation",
  one: {
    object: objCustodyVault,
    metadata: {
      apiName: "attestationRecords",
      displayName: "attestationRecords",
      pluralDisplayName: "attestationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "custodyVaults",
      displayName: "custodyVaults",
      pluralDisplayName: "custodyVaults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "vaultId",
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends a new event-sourced entry to the ledger with dual-control adjustment and negative-balance prevention.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    assetCode: reqStr(),
    quantity: reqDbl(),
    balanceAfter: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateSolvencyKernel = defineCreateObjectAction({
  objectType: objSolvencySnapshot,
  apiName: "evaluate-solvency-kernel",
  displayName: "Evaluate Solvency Kernel",
  description: "Runs the integer-coded fail-closed solvency kernel to produce a new solvency snapshot for an asset.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    assetCode: reqStr(),
    reserveQuantity: reqDbl(),
    liabilityQuantity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAttestation = defineCreateObjectAction({
  objectType: objAttestationRecord,
  apiName: "publish-attestation",
  displayName: "Publish Attestation",
  description: "Publishes a Merkle-sum PoR+PoL attestation with user inclusion proofs to the cross-runtime pinned root.",
  status: "active",
  parameterConfiguration: {
    attestId: reqStr(),
    merkleRoot: reqStr(),
    inclusionProof: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionGovernancePhase = defineCreateObjectAction({
  objectType: objGovernancePhase,
  apiName: "transition-governance-phase",
  displayName: "Transition Governance Phase",
  description: "Advances or rolls back the exchange governance phase under the governor façade with invariant checks.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    isActive: reqBool(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditCustodyVault = defineCreateObjectAction({
  objectType: objCustodyVault,
  apiName: "audit-custody-vault",
  displayName: "Audit Custody Vault",
  description: "Triggers a full-reserve audit of the custody vault and updates the lastAuditAt timestamp.",
  status: "active",
  parameterConfiguration: {
    vaultId: reqStr(),
    assetCode: reqStr(),
    totalHeld: reqDbl(),
    isFullReserve: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
