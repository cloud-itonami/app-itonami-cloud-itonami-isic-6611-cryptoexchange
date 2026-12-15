import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateSolvencyKernel {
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isSolvent: {
      displayName: 'IsSolvent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    liabilityQuantity: {
      displayName: 'LiabilityQuantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reserveQuantity: {
      displayName: 'ReserveQuantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Runs the integer-coded fail-closed solvency kernel to produce a new solvency snapshot for an asset.
   */
  export interface Params {
    readonly assetCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSolvent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly liabilityQuantity: ActionParam.PrimitiveType<'double'>;

    readonly reserveQuantity: ActionParam.PrimitiveType<'double'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vaultId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the integer-coded fail-closed solvency kernel to produce a new solvency snapshot for an asset.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateSolvencyKernel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateSolvencyKernel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the integer-coded fail-closed solvency kernel to produce a new solvency snapshot for an asset.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSolvent]
 * @param {ActionParam.PrimitiveType<"double">} liabilityQuantity
 * @param {ActionParam.PrimitiveType<"double">} reserveQuantity
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vaultId]
 */
export interface evaluateSolvencyKernel extends ActionDefinition<evaluateSolvencyKernel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateSolvencyKernel';
    description: 'Runs the integer-coded fail-closed solvency kernel to produce a new solvency snapshot for an asset.';
    displayName: 'Evaluate Solvency Kernel';
    modifiedEntities: {
      SolvencySnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateSolvencyKernel.ParamsDefinition;
    rid: 'ri.action.evaluate-solvency-kernel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-solvency-kernel';

    signatures: evaluateSolvencyKernel.Signatures;
  };
  apiName: 'evaluateSolvencyKernel';
  type: 'action';
  unsanitizedApiName: 'evaluate-solvency-kernel';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateSolvencyKernel: evaluateSolvencyKernel = {
  apiName: 'evaluateSolvencyKernel',
  type: 'action',
  unsanitizedApiName: 'evaluate-solvency-kernel',
  osdkMetadata: $osdkMetadata,
};
