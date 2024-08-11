import { TestBed } from '@angular/core/testing';

import { DbtablesService } from './dbtables.service';

describe('DbtablesService', () => {
  let service: DbtablesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DbtablesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
