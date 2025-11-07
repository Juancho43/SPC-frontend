import {TestBed} from '@angular/core/testing';

import {CancelGoal} from './cancel-goal';

describe('CancelGoal', () => {
  let service: CancelGoal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CancelGoal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
