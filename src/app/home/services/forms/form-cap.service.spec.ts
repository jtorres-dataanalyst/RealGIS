import { TestBed } from '@angular/core/testing';

import { AssetService } from './form-cap.service';

describe('ActiveService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: AssetService = TestBed.get(AssetService);
    expect(service).toBeTruthy();
  });
});
