import {Goal} from '../goal/Goal';

export interface Profile{
  id?: string;
  name: string;
  totalConfidence?: number;
  goals?: Goal[];
}

export interface CreateProfileRequest{
  name: string;
}

export interface EditProfileRequest{
  id: string;
  name: string;
}
