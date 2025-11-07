import {TestBed} from '@angular/core/testing';

import {NewProfile} from './new-profile';

describe('NewProfile', () => {
  let service: NewProfile;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewProfile);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
