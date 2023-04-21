import { TestBed } from '@angular/core/testing';

import { SubscriberService } from './subscriber.service';

describe('ObjectTypesService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: SubscriberService = TestBed.get(SubscriberService);
    expect(service).toBeTruthy();
  });
});
