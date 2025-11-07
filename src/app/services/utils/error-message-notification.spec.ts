import {TestBed} from '@angular/core/testing';

import {ErrorMessageNotification} from './error-message-notification';

describe('ErrorMessageNotification', () => {
  let service: ErrorMessageNotification;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErrorMessageNotification);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
