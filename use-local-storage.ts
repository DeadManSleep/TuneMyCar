export type BuildAIRequest = {
  vehicleId: string;
  goals: string[];
  budget?: number;
};

export type BuildAIResult = {
  id: string;
  vehicleId: string;
  summary: string;
  stages: Array<{
    name: string;
    description: string;
    estimatedPowerGain: string;
  }>;
  createdAt: string;
};
