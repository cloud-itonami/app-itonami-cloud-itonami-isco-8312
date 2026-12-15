import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyServiceRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brakeCheckResult: {
      displayName: 'BrakeCheckResult';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shiftDate: {
      displayName: 'ShiftDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signalObservationCount: {
      displayName: 'SignalObservationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    switchLogEntryCount: {
      displayName: 'SwitchLogEntryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tripSegment: {
      displayName: 'TripSegment';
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
   * Marks a service record as governor-verified after cross-checking against the audit ledger and policy constraints.
   */
  export interface Params {
    readonly brakeCheckResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shiftDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly signalObservationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly switchLogEntryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tripSegment: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a service record as governor-verified after cross-checking against the audit ledger and policy constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyServiceRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyServiceRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a service record as governor-verified after cross-checking against the audit ledger and policy constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} brakeCheckResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftDate
 * @param {ActionParam.PrimitiveType<"integer">} [signalObservationCount]
 * @param {ActionParam.PrimitiveType<"integer">} [switchLogEntryCount]
 * @param {ActionParam.PrimitiveType<"string">} tripSegment
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyServiceRecord extends ActionDefinition<verifyServiceRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyServiceRecord';
    description: 'Marks a service record as governor-verified after cross-checking against the audit ledger and policy constraints.';
    displayName: 'Verify Service Record';
    modifiedEntities: {
      ServiceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyServiceRecord.ParamsDefinition;
    rid: 'ri.action.verify-service-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-service-record';

    signatures: verifyServiceRecord.Signatures;
  };
  apiName: 'verifyServiceRecord';
  type: 'action';
  unsanitizedApiName: 'verify-service-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyServiceRecord: verifyServiceRecord = {
  apiName: 'verifyServiceRecord',
  type: 'action',
  unsanitizedApiName: 'verify-service-record',
  osdkMetadata: $osdkMetadata,
};
