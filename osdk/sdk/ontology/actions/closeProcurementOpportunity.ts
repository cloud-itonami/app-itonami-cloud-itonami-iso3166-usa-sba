import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeProcurementOpportunity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isClosed: {
      displayName: 'IsClosed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    opportunityId: {
      displayName: 'OpportunityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postingDate: {
      displayName: 'PostingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    setAsideCategory: {
      displayName: 'SetAsideCategory';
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
   * Marks a procurement opportunity as closed and records the closure timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isClosed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly opportunityId: ActionParam.PrimitiveType<'string'>;

    readonly postingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly setAsideCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a procurement opportunity as closed and records the closure timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeProcurementOpportunity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeProcurementOpportunity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a procurement opportunity as closed and records the closure timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isClosed]
 * @param {ActionParam.PrimitiveType<"string">} opportunityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [postingDate]
 * @param {ActionParam.PrimitiveType<"string">} setAsideCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeProcurementOpportunity extends ActionDefinition<closeProcurementOpportunity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeProcurementOpportunity';
    description: 'Marks a procurement opportunity as closed and records the closure timestamp.';
    displayName: 'Close Procurement Opportunity';
    modifiedEntities: {
      ProcurementOpportunity: {
        created: true;
        modified: false;
      };
    };
    parameters: closeProcurementOpportunity.ParamsDefinition;
    rid: 'ri.action.close-procurement-opportunity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-procurement-opportunity';

    signatures: closeProcurementOpportunity.Signatures;
  };
  apiName: 'closeProcurementOpportunity';
  type: 'action';
  unsanitizedApiName: 'close-procurement-opportunity';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeProcurementOpportunity: closeProcurementOpportunity = {
  apiName: 'closeProcurementOpportunity',
  type: 'action',
  unsanitizedApiName: 'close-procurement-opportunity',
  osdkMetadata: $osdkMetadata,
};
