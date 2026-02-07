import {Goal} from '../goal/Goal';
import {Goaleable} from '../goal/Goaleable';

export interface Profile{
  id?: string;
  name: string;
  totalConfidence?: number;
  goals?: Goaleable[];
}

export interface CreateProfileRequest{
  name: string;
}

export interface EditProfileRequest{
  id: string;
  name: string;
}
