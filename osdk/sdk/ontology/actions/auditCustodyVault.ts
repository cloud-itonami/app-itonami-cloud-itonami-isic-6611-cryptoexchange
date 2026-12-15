import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace auditCustodyVault {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetCode: {
      displayName: 'AssetCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFullReserve: {
      displayName: 'IsFullReserve';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAuditAt: {
      displayName: 'LastAuditAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalHeld: {
      displayName: 'TotalHeld';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vaultId: {
      displayName: 'VaultId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a full-reserve audit of the custody vault and updates the lastAuditAt timestamp.
   */
  export interface Params {
    readonly assetCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFullReserve: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAuditAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalHeld: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vaultId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a full-reserve audit of the custody vault and updates the lastAuditAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: auditCustodyVault.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<auditCustodyVault.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a full-reserve audit of the custody vault and updates the lastAuditAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFullReserve
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditAt]
 * @param {ActionParam.PrimitiveType<"double">} totalHeld
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vaultId
 */
export interface auditCustodyVault extends ActionDefinition<auditCustodyVault.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditCustodyVault';
    description: 'Triggers a full-reserve audit of the custody vault and updates the lastAuditAt timestamp.';
    displayName: 'Audit Custody Vault';
    modifiedEntities: {
      CustodyVault: {
        created: true;
        modified: false;
      };
    };
    parameters: auditCustodyVault.ParamsDefinition;
    rid: 'ri.action.audit-custody-vault';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'audit-custody-vault';

    signatures: auditCustodyVault.Signatures;
  };
  apiName: 'auditCustodyVault';
  type: 'action';
  unsanitizedApiName: 'audit-custody-vault';
  osdkMetadata: typeof $osdkMetadata;
}

export const auditCustodyVault: auditCustodyVault = {
  apiName: 'auditCustodyVault',
  type: 'action',
  unsanitizedApiName: 'audit-custody-vault',
  osdkMetadata: $osdkMetadata,
};
