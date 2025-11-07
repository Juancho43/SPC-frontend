import {TestBed} from '@angular/core/testing';

import {SuccessMessageNotification} from './success-message-notification';

describe('SuccessMessageNotification', () => {
  let service: SuccessMessageNotification;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SuccessMessageNotification);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
