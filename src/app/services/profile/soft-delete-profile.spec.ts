import { TestBed } from '@angular/core/testing';

import { SoftDeleteProfile } from './soft-delete-profile';

describe('SoftDeleteProfile', () => {
  let service: SoftDeleteProfile;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SoftDeleteProfile);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
