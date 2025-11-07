import { TestBed } from '@angular/core/testing';

import { EditProfile } from './edit-profile';

describe('EditProfile', () => {
  let service: EditProfile;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EditProfile);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
