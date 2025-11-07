import {TestBed} from '@angular/core/testing';

import {CurrentProfile} from './current-profile';

describe('CurrentProfile', () => {
  let service: CurrentProfile;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrentProfile);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
