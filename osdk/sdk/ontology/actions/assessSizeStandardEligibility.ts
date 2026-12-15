import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessSizeStandardEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationDate: {
      displayName: 'ApplicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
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
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    status: {
      displayName: 'Status';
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
  };

  /**
   * Evaluates an application against the applicable size-standard rules under 13 CFR part 121 and updates the isEligible flag.
   */
  export interface Params {
    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly applicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly certificationLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates an application against the applicable size-standard rules under 13 CFR part 121 and updates the isEligible flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessSizeStandardEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessSizeStandardEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates an application against the applicable size-standard rules under 13 CFR part 121 and updates the isEligible flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"timestamp">} applicationDate
 * @param {ActionParam.PrimitiveType<"string">} [certificationLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligible]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessSizeStandardEligibility extends ActionDefinition<assessSizeStandardEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessSizeStandardEligibility';
    description: 'Evaluates an application against the applicable size-standard rules under 13 CFR part 121 and updates the isEligible flag.';
    displayName: 'Assess Size Standard Eligibility';
    modifiedEntities: {
      CertificationApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: assessSizeStandardEligibility.ParamsDefinition;
    rid: 'ri.action.assess-size-standard-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-size-standard-eligibility';

    signatures: assessSizeStandardEligibility.Signatures;
  };
  apiName: 'assessSizeStandardEligibility';
  type: 'action';
  unsanitizedApiName: 'assess-size-standard-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessSizeStandardEligibility: assessSizeStandardEligibility = {
  apiName: 'assessSizeStandardEligibility',
  type: 'action',
  unsanitizedApiName: 'assess-size-standard-eligibility',
  osdkMetadata: $osdkMetadata,
};
