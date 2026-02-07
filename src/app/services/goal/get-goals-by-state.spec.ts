import { TestBed } from '@angular/core/testing';

import { GetGoalsByState } from './get-goals-by-state';

describe('GetGoalsByState', () => {
  let service: GetGoalsByState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetGoalsByState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
