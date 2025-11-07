import {TestBed} from '@angular/core/testing';

import {GetGoal} from './get-goal';

describe('GetGoal', () => {
  let service: GetGoal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetGoal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
