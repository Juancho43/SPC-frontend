import { TestBed } from '@angular/core/testing';

import { CurrentFilter } from './current-filter';

describe('CurrentFilter', () => {
  let service: CurrentFilter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrentFilter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
