import {TestBed} from '@angular/core/testing';

import {GetProfile} from './get-profile';

describe('GetProfile', () => {
  let service: GetProfile;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetProfile);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
