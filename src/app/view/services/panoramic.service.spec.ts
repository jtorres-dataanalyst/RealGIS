import { TestBed } from '@angular/core/testing';

import { PanoramicService } from './panoramic.service';

describe('PanoramicService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: PanoramicService = TestBed.get(PanoramicService);
    expect(service).toBeTruthy();
  });
});
