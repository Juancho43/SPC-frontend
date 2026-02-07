import {Goal} from './Goal';

export interface Goaleable{
  id: string;
  goal: Goal;
  type: string;
  state: string;
  totalPoints: number;
}
