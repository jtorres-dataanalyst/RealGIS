import { TestBed } from '@angular/core/testing';

import { FieldFormService } from './field-form.service';

describe('FieldFormService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: FieldFormService = TestBed.get(FieldFormService);
    expect(service).toBeTruthy();
  });
});
