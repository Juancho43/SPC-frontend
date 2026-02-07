import {Goaleable} from './Goaleable';

export interface Goal {
  id?: string;
  title: string;
  cost: number
  description?: string;
  state?: string;
  profileId?: string;
  type: string;
  deadline?: Date;
  goals?: Goaleable[],
  parentGoal?: Goaleable,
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
  type?: string;
  deadline?: Date;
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
export interface ProgressiveGoalRequest{
  goal: CreateGoalRequest;
  amount: number;
  measureUnit: string;
}
export interface ProgressiveGoalResponse{
  id: string;
  goal: Goaleable;
  amount: number;
  unit: string;
}
