import { TestBed } from '@angular/core/testing';

import { GetAllProfiles } from './get-all-profiles';

describe('GetAllProfiles', () => {
  let service: GetAllProfiles;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetAllProfiles);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
