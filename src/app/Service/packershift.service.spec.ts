import { TestBed } from '@angular/core/testing';

import { PackershiftService } from './packershift.service';

describe('PackershiftService', () => {
  let service: PackershiftService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackershiftService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
