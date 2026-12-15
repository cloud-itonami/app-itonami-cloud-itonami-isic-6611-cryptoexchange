import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LedgerEntry } from './LedgerEntry.js';
import type { GovernancePhase } from './GovernancePhase.js';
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

export namespace OrderBook {
  export type PropertyKeys =
    | 'basePair'
    | 'bestAsk'
    | 'bestBid'
    | 'bookId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastUpdated'
    | 'phaseId'
    | 'spreadBps'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governancePhases: $SingleLinkAccessor<GovernancePhase>;
    readonly ledgerEntries: $SingleLinkAccessor<LedgerEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BasePair'
     */
    readonly basePair: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BestAsk'
     */
    readonly bestAsk: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BestBid'
     */
    readonly bestBid: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BookId'
     */
    readonly bookId: $PropType['string'];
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
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpreadBps'
     */
    readonly spreadBps: $PropType['double'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OrderBook, OrderBook.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrderBook.Props = keyof OrderBook.Props,
  > = $Osdk.Instance<OrderBook, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrderBook.Props = keyof OrderBook.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OrderBook extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OrderBook';
  primaryKeyApiName: 'bookId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OrderBook.ObjectSet;
    props: OrderBook.Props;
    linksType: OrderBook.Links;
    strictProps: OrderBook.StrictProps;
    requiredProps: 'bookId';
    apiName: 'OrderBook';
    description: 'Deterministic price-time matching order book for a single trading pair with maker price rule and self-trade prevention.';
    displayName: 'Order Book';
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
      governancePhases: $ObjectMetadata.Link<GovernancePhase, false>;
      ledgerEntries: $ObjectMetadata.Link<LedgerEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bookId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BasePair'
       */
      basePair: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BestAsk'
       */
      bestAsk: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BestBid'
       */
      bestBid: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BookId'
       */
      bookId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpreadBps'
       */
      spreadBps: $PropertyDef<'double', 'nullable', 'single'>;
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
    };
    rid: 'ri.OrderBook';
    status: 'ACTIVE';
    titleProperty: 'bookId';
    type: 'object';
    visibility: undefined;
  };
}

export const OrderBook = {
  type: 'object',
  apiName: 'OrderBook',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bookId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OrderBook',
  },
} satisfies OrderBook & { internalDoNotUseMetadata: { rid: string } } as OrderBook;
