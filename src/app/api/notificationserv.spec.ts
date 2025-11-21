import { TestBed } from '@angular/core/testing';

import { Notificationserv } from './notificationserv';

describe('Notificationserv', () => {
  let service: Notificationserv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Notificationserv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
