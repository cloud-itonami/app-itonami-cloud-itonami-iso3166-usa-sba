import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CertificationApplication } from './CertificationApplication.js';
import type { SizeStandardRule } from './SizeStandardRule.js';
import type { RegulatoryCitation } from './RegulatoryCitation.js';
import type { ProcurementOpportunity } from './ProcurementOpportunity.js';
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

export namespace SocioEconomicProgramme {
  export type PropertyKeys =
    | 'cfrPart'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastReviewedAt'
    | 'programmeCode'
    | 'programmeName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applications: CertificationApplication.ObjectSet;
    readonly citedProgramme: $SingleLinkAccessor<RegulatoryCitation>;
    readonly gatingRule: $SingleLinkAccessor<SizeStandardRule>;
    readonly targetingOpportunities: $SingleLinkAccessor<ProcurementOpportunity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CfrPart'
     */
    readonly cfrPart: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReviewedAt'
     */
    readonly lastReviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgrammeCode'
     */
    readonly programmeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgrammeName'
     */
    readonly programmeName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SocioEconomicProgramme, SocioEconomicProgramme.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SocioEconomicProgramme.Props = keyof SocioEconomicProgramme.Props,
  > = $Osdk.Instance<SocioEconomicProgramme, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SocioEconomicProgramme.Props = keyof SocioEconomicProgramme.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SocioEconomicProgramme extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SocioEconomicProgramme';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SocioEconomicProgramme.ObjectSet;
    props: SocioEconomicProgramme.Props;
    linksType: SocioEconomicProgramme.Links;
    strictProps: SocioEconomicProgramme.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SocioEconomicProgramme';
    description: 'A specific SBA set-aside or certification programme such as 8(a), HUBZone, WOSB, or SDVOSB, governed by a distinct CFR part.';
    displayName: 'Socio-Economic Programme';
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
      applications: $ObjectMetadata.Link<CertificationApplication, true>;
      citedProgramme: $ObjectMetadata.Link<RegulatoryCitation, false>;
      gatingRule: $ObjectMetadata.Link<SizeStandardRule, false>;
      targetingOpportunities: $ObjectMetadata.Link<ProcurementOpportunity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CfrPart'
       */
      cfrPart: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReviewedAt'
       */
      lastReviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgrammeCode'
       */
      programmeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgrammeName'
       */
      programmeName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SocioEconomicProgramme';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SocioEconomicProgramme = {
  type: 'object',
  apiName: 'SocioEconomicProgramme',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SocioEconomicProgramme',
  },
} satisfies SocioEconomicProgramme & { internalDoNotUseMetadata: { rid: string } } as SocioEconomicProgramme;
