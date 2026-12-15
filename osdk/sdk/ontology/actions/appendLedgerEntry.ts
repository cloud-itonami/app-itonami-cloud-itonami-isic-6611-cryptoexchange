import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetCode: {
      displayName: 'AssetCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    balanceAfter: {
      displayName: 'BalanceAfter';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
  };

  /**
   * Appends a new event-sourced entry to the ledger with dual-control adjustment and negative-balance prevention.
   */
  export interface Params {
    readonly assetCode: ActionParam.PrimitiveType<'string'>;

    readonly balanceAfter: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'double'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new event-sourced entry to the ledger with dual-control adjustment and negative-balance prevention.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new event-sourced entry to the ledger with dual-control adjustment and negative-balance prevention.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetCode
 * @param {ActionParam.PrimitiveType<"double">} balanceAfter
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendLedgerEntry extends ActionDefinition<appendLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendLedgerEntry';
    description: 'Appends a new event-sourced entry to the ledger with dual-control adjustment and negative-balance prevention.';
    displayName: 'Append Ledger Entry';
    modifiedEntities: {
      LedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendLedgerEntry.ParamsDefinition;
    rid: 'ri.action.append-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-ledger-entry';

    signatures: appendLedgerEntry.Signatures;
  };
  apiName: 'appendLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'append-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendLedgerEntry: appendLedgerEntry = {
  apiName: 'appendLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'append-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
