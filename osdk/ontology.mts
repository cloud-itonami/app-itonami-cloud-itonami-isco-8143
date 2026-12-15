import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8143 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPaperConvertingPlant = defineObject({
  apiName: "PaperConvertingPlant",
  displayName: "Paper Converting Plant",
  pluralDisplayName: "Paper Converting Plants",
  description: "A physical paper-converting facility that processes raw paper reels into finished paper products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plantName: str(),
    reelCapacity: int(),
    operatingSince: ts(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMachineOperatorCrew = defineObject({
  apiName: "MachineOperatorCrew",
  displayName: "Machine Operator Crew",
  pluralDisplayName: "Machine Operator Crews",
  description: "A group of paper products machine operators assigned to a converting plant shift.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    headcount: int(),
    isOnDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConvertingTask = defineObject({
  apiName: "ConvertingTask",
  displayName: "Converting Task",
  pluralDisplayName: "Converting Tasks",
  description: "A discrete paper-converting operation assigned to a machine operator crew member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    priority: int(),
    estimatedDurationMinutes: int(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "An order for raw materials or finished goods in the paper-converting supply chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    materialType: str(),
    quantity: int(),
    requestedDeliveryDate: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionRecord = defineObject({
  apiName: "GovernorDecisionRecord",
  displayName: "Governor Decision Record",
  pluralDisplayName: "Governor Decision Records",
  description: "An immutable audit record of a governor-gated decision made by the PaperCoordGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsMeasurement = defineObject({
  apiName: "PhysicsMeasurement",
  displayName: "Physics Measurement",
  pluralDisplayName: "Physics Measurements",
  description: "A sensor or simulation measurement taken from the paper-converting process physics model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measurementType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    measuredAt: ts(),
    isWithinTolerance: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlantHasCrew = defineLink({
  apiName: "plantHasCrew",
  one: {
    object: objPaperConvertingPlant,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineOperatorCrew,
    metadata: {
      apiName: "operatingPlant",
      displayName: "operatingPlant",
      pluralDisplayName: "operatingPlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewAssignedTask = defineLink({
  apiName: "crewAssignedTask",
  one: {
    object: objMachineOperatorCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConvertingTask,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlantReceivesSupply = defineLink({
  apiName: "plantReceivesSupply",
  one: {
    object: objPaperConvertingPlant,
    metadata: {
      apiName: "incomingOrders",
      displayName: "incomingOrders",
      pluralDisplayName: "incomingOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "receivingPlant",
      displayName: "receivingPlant",
      pluralDisplayName: "receivingPlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskTriggersGovernorReview = defineLink({
  apiName: "taskTriggersGovernorReview",
  one: {
    object: objConvertingTask,
    metadata: {
      apiName: "governorRecords",
      displayName: "governorRecords",
      pluralDisplayName: "governorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "triggeringTask",
      displayName: "triggeringTask",
      pluralDisplayName: "triggeringTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlantProducesMeasurement = defineLink({
  apiName: "plantProducesMeasurement",
  one: {
    object: objPaperConvertingPlant,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsMeasurement,
    metadata: {
      apiName: "sourcePlant",
      displayName: "sourcePlant",
      pluralDisplayName: "sourcePlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignConvertingTask = defineCreateObjectAction({
  objectType: objConvertingTask,
  apiName: "assign-converting-task",
  displayName: "Assign Converting Task",
  description: "Assign a new paper-converting task to a machine operator crew with priority and duration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    priority: reqInt(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteConvertingTask = defineCreateObjectAction({
  objectType: objConvertingTask,
  apiName: "complete-converting-task",
  displayName: "Complete Converting Task",
  description: "Mark a converting task as completed and record the actual duration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    priority: reqInt(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Create a new supply order for raw materials or finished goods with delivery date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    materialType: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor-gated decision outcome with rationale and approval status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogPhysicsMeasurement = defineCreateObjectAction({
  objectType: objPhysicsMeasurement,
  apiName: "log-physics-measurement",
  displayName: "Log Physics Measurement",
  description: "Record a process-physics sensor measurement from the converting plant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measurementType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
