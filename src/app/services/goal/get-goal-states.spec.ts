import { TestBed } from '@angular/core/testing';

import { GetGoalStates } from './get-goal-states';

describe('GetGoalStates', () => {
  let service: GetGoalStates;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetGoalStates);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
