import { TestBed } from '@angular/core/testing';

import { FieldOptionFormService } from './field-option-form.service';

describe('FieldOptionFormService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: FieldOptionFormService = TestBed.get(FieldOptionFormService);
    expect(service).toBeTruthy();
  });
});
