import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCertifiedShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationRef: {
      displayName: 'CertificationRef';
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
    destinationFacilityId: {
      displayName: 'DestinationFacilityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shipmentCode: {
      displayName: 'ShipmentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippedAt: {
      displayName: 'ShippedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Dispatches a certified seed shipment to a propagation facility after all quality assessments pass.
   */
  export interface Params {
    readonly certificationRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacilityId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shipmentCode: ActionParam.PrimitiveType<'string'>;

    readonly shippedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a certified seed shipment to a propagation facility after all quality assessments pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCertifiedShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCertifiedShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches a certified seed shipment to a propagation facility after all quality assessments pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [certificationRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacilityId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"string">} shipmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [shippedAt]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCertifiedShipment extends ActionDefinition<dispatchCertifiedShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCertifiedShipment';
    description: 'Dispatches a certified seed shipment to a propagation facility after all quality assessments pass.';
    displayName: 'Dispatch Certified Shipment';
    modifiedEntities: {
      CertifiedSeedShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCertifiedShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-certified-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-certified-shipment';

    signatures: dispatchCertifiedShipment.Signatures;
  };
  apiName: 'dispatchCertifiedShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-certified-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCertifiedShipment: dispatchCertifiedShipment = {
  apiName: 'dispatchCertifiedShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-certified-shipment',
  osdkMetadata: $osdkMetadata,
};
