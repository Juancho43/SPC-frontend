import {TestBed} from '@angular/core/testing';

import {NewGoalRequest} from './new-goal.service';

describe('CreateGoal', () => {
  let service: NewGoalRequest;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewGoalRequest);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
