import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SolvencySnapshot } from './SolvencySnapshot.js';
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

export namespace CustodyVault {
  export type PropertyKeys =
    | 'assetCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFullReserve'
    | 'lastAuditAt'
    | 'totalHeld'
    | 'updatedAt'
    | 'validationDigest'
    | 'vaultId';

  export interface Links {
    readonly attestationRecords: AttestationRecord.ObjectSet;
    readonly solvencySnapshots: SolvencySnapshot.ObjectSet;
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
     *   display name: 'IsFullReserve'
     */
    readonly isFullReserve: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAuditAt'
     */
    readonly lastAuditAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalHeld'
     */
    readonly totalHeld: $PropType['double'] | undefined;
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
    readonly vaultId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CustodyVault, CustodyVault.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustodyVault.Props = keyof CustodyVault.Props,
  > = $Osdk.Instance<CustodyVault, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustodyVault.Props = keyof CustodyVault.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CustodyVault extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CustodyVault';
  primaryKeyApiName: 'vaultId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CustodyVault.ObjectSet;
    props: CustodyVault.Props;
    linksType: CustodyVault.Links;
    strictProps: CustodyVault.StrictProps;
    requiredProps: 'vaultId';
    apiName: 'CustodyVault';
    description: 'Full-reserve custody vault holding customer assets with dual-control adjustments and fail-closed safety kernel enforcement.';
    displayName: 'Custody Vault';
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
      solvencySnapshots: $ObjectMetadata.Link<SolvencySnapshot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'vaultId';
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
       *   display name: 'IsFullReserve'
       */
      isFullReserve: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAuditAt'
       */
      lastAuditAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalHeld'
       */
      totalHeld: $PropertyDef<'double', 'nullable', 'single'>;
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
      vaultId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.CustodyVault';
    status: 'ACTIVE';
    titleProperty: 'vaultId';
    type: 'object';
    visibility: undefined;
  };
}

export const CustodyVault = {
  type: 'object',
  apiName: 'CustodyVault',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'vaultId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CustodyVault',
  },
} satisfies CustodyVault & { internalDoNotUseMetadata: { rid: string } } as CustodyVault;
