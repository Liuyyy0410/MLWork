
export enum PageType {
  WORKFLOW = 'WORKFLOW',
  DOCS = 'DOCS',
  SETTINGS = 'SETTINGS'
}

export enum StepType {
  DATA_PREP = 'STEP_1',
  MODEL_CONFIG = 'STEP_2',
  RESULTS = 'STEP_3'
}

export interface SystemSettings {
  testSplit: number;
  randomSeed: number;
  defaultModel: string;
}

export interface ModelParam {
  name: string;
  description: string;
  value: string | number;
}
