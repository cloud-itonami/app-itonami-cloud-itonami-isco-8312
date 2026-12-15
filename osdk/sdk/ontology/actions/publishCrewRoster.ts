import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishCrewRoster {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedOperatorCount: {
      displayName: 'AssignedOperatorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    coverageRatio: {
      displayName: 'CoverageRatio';
      multiplicity: false;
      nullable: true;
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rosterPeriodEnd: {
      displayName: 'RosterPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rosterPeriodStart: {
      displayName: 'RosterPeriodStart';
      multiplicity: false;
      nullable: false;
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
   * Publishes a crew roster to the scheduling system after governor approval, making shift assignments visible to operators.
   */
  export interface Params {
    readonly assignedOperatorCount: ActionParam.PrimitiveType<'integer'>;

    readonly coverageRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rosterPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly rosterPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a crew roster to the scheduling system after governor approval, making shift assignments visible to operators.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishCrewRoster.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishCrewRoster.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a crew roster to the scheduling system after governor approval, making shift assignments visible to operators.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} assignedOperatorCount
 * @param {ActionParam.PrimitiveType<"double">} [coverageRatio]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"timestamp">} rosterPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} rosterPeriodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishCrewRoster extends ActionDefinition<publishCrewRoster.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishCrewRoster';
    description: 'Publishes a crew roster to the scheduling system after governor approval, making shift assignments visible to operators.';
    displayName: 'Publish Crew Roster';
    modifiedEntities: {
      CrewRoster: {
        created: true;
        modified: false;
      };
    };
    parameters: publishCrewRoster.ParamsDefinition;
    rid: 'ri.action.publish-crew-roster';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-crew-roster';

    signatures: publishCrewRoster.Signatures;
  };
  apiName: 'publishCrewRoster';
  type: 'action';
  unsanitizedApiName: 'publish-crew-roster';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishCrewRoster: publishCrewRoster = {
  apiName: 'publishCrewRoster',
  type: 'action',
  unsanitizedApiName: 'publish-crew-roster',
  osdkMetadata: $osdkMetadata,
};
