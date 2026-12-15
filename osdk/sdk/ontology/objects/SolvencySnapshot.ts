import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CustodyVault } from './CustodyVault.js';
import type { AttestationRecord } from './AttestationRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SolvencySnapshot {
  export type PropertyKeys =
    | 'assetCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'evaluatedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSolvent'
    | 'liabilityQuantity'
    | 'reserveQuantity'
    | 'snapshotId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vaultId';

  export interface Links {
    readonly attestationRecords: AttestationRecord.ObjectSet;
    readonly custodyVaults: $SingleLinkAccessor<CustodyVault>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetCode'
     */
    readonly assetCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSolvent'
     */
    readonly isSolvent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LiabilityQuantity'
     */
    readonly liabilityQuantity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReserveQuantity'
     */
    readonly reserveQuantity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VaultId'
     */
    readonly vaultId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SolvencySnapshot, SolvencySnapshot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SolvencySnapshot.Props = keyof SolvencySnapshot.Props,
  > = $Osdk.Instance<SolvencySnapshot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SolvencySnapshot.Props = keyof SolvencySnapshot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SolvencySnapshot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SolvencySnapshot';
  primaryKeyApiName: 'snapshotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SolvencySnapshot.ObjectSet;
    props: SolvencySnapshot.Props;
    linksType: SolvencySnapshot.Links;
    strictProps: SolvencySnapshot.StrictProps;
    requiredProps: 'snapshotId';
    apiName: 'SolvencySnapshot';
    description: 'Integer-coded solvency kernel output verifying per-asset attested reserves against customer liabilities.';
    displayName: 'Solvency Snapshot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attestationRecords: $ObjectMetadata.Link<AttestationRecord, true>;
      custodyVaults: $ObjectMetadata.Link<CustodyVault, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'snapshotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetCode'
       */
      assetCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSolvent'
       */
      isSolvent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LiabilityQuantity'
       */
      liabilityQuantity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReserveQuantity'
       */
      reserveQuantity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VaultId'
       */
      vaultId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SolvencySnapshot';
    status: 'ACTIVE';
    titleProperty: 'snapshotId';
    type: 'object';
    visibility: undefined;
  };
}

export const SolvencySnapshot = {
  type: 'object',
  apiName: 'SolvencySnapshot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'snapshotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SolvencySnapshot',
  },
} satisfies SolvencySnapshot & { internalDoNotUseMetadata: { rid: string } } as SolvencySnapshot;
