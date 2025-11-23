export interface Goal {
  id?: string;
  title: string;
  cost: number
  description?: string;
  state?: string;
  profileId?: string;
  goals?: Goal[],
  parentGoal?: Goal,
  earnedPoints?: number;
  penaltyApplied?: number;
}
export interface CreateGoalRequest{
  name: string;
  description?: string;
  cost: number;
  state: string;
  profileId: string;
  parentGoalId?: string;
}
export interface GoalUpdateRequest{
  id: string;
  profileId: string;
  goal: {
    name: string;
    description: string;
    cost: number;
    state: string;
  }
}
export interface CompleteGoalRequest{
  goalId: string;
  profileId: string;
}
export interface CancelGoalRequest{
  goalId: string;
  profileId: string;
}
