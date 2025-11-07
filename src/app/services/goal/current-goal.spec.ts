import {TestBed} from '@angular/core/testing';

import {CurrentGoal} from './current-goal';

describe('CurrentGoal', () => {
  let service: CurrentGoal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrentGoal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
