import { TestBed } from '@angular/core/testing';

import { NewProgressiveGoalHttp } from './new-progressive-goal-http.service';

describe('NewProgressiveGoal', () => {
  let service: NewProgressiveGoalHttp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewProgressiveGoalHttp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
