import {TestBed} from '@angular/core/testing';

import {EditGoalRequest} from './edit-goal-request.service';

describe('EditGoal', () => {
  let service: EditGoalRequest;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EditGoalRequest);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
