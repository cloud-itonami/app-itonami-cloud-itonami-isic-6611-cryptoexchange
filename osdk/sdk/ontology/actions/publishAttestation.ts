import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestId: {
      displayName: 'AttestId';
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
    inclusionProof: {
      displayName: 'InclusionProof';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    merkleRoot: {
      displayName: 'MerkleRoot';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: true;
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
   * Publishes a Merkle-sum PoR+PoL attestation with user inclusion proofs to the cross-runtime pinned root.
   */
  export interface Params {
    readonly attestId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inclusionProof: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly merkleRoot: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vaultId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a Merkle-sum PoR+PoL attestation with user inclusion proofs to the cross-runtime pinned root.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a Merkle-sum PoR+PoL attestation with user inclusion proofs to the cross-runtime pinned root.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inclusionProof
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} merkleRoot
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vaultId]
 */
export interface publishAttestation extends ActionDefinition<publishAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAttestation';
    description: 'Publishes a Merkle-sum PoR+PoL attestation with user inclusion proofs to the cross-runtime pinned root.';
    displayName: 'Publish Attestation';
    modifiedEntities: {
      AttestationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAttestation.ParamsDefinition;
    rid: 'ri.action.publish-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-attestation';

    signatures: publishAttestation.Signatures;
  };
  apiName: 'publishAttestation';
  type: 'action';
  unsanitizedApiName: 'publish-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAttestation: publishAttestation = {
  apiName: 'publishAttestation',
  type: 'action',
  unsanitizedApiName: 'publish-attestation',
  osdkMetadata: $osdkMetadata,
};
