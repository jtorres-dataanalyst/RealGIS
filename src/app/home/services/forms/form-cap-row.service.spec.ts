import { TestBed } from '@angular/core/testing';

import { FormCapRowService } from './form-cap-row.service';

describe('FormCapRowService', () => {
  let service: FormCapRowService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FormCapRowService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
