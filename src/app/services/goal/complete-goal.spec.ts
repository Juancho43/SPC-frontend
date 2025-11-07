import {TestBed} from '@angular/core/testing';

import {CompleteGoal} from './complete-goal';

describe('CompleteGoal', () => {
  let service: CompleteGoal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CompleteGoal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
