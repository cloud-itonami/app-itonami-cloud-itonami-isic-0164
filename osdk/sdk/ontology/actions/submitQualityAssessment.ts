import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitQualityAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentCode: {
      displayName: 'AssessmentCode';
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
    diseaseDetected: {
      displayName: 'DiseaseDetected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    germinationRatePercent: {
      displayName: 'GerminationRatePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    purityPercent: {
      displayName: 'PurityPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    testedAt: {
      displayName: 'TestedAt';
      multiplicity: false;
      nullable: true;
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
   * Records lab results for germination rate, purity, moisture, and disease testing on a seed lot.
   */
  export interface Params {
    readonly assessmentCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diseaseDetected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly germinationRatePercent: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly moisturePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly purityPercent: ActionParam.PrimitiveType<'double'>;

    readonly testedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records lab results for germination rate, purity, moisture, and disease testing on a seed lot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitQualityAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitQualityAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records lab results for germination rate, purity, moisture, and disease testing on a seed lot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [diseaseDetected]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} germinationRatePercent
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [moisturePercent]
 * @param {ActionParam.PrimitiveType<"double">} purityPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [testedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitQualityAssessment extends ActionDefinition<submitQualityAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitQualityAssessment';
    description: 'Records lab results for germination rate, purity, moisture, and disease testing on a seed lot.';
    displayName: 'Submit Quality Assessment';
    modifiedEntities: {
      QualityAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitQualityAssessment.ParamsDefinition;
    rid: 'ri.action.submit-quality-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-quality-assessment';

    signatures: submitQualityAssessment.Signatures;
  };
  apiName: 'submitQualityAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-quality-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitQualityAssessment: submitQualityAssessment = {
  apiName: 'submitQualityAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-quality-assessment',
  osdkMetadata: $osdkMetadata,
};
