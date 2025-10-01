import { TestBed } from '@angular/core/testing';

import { PackagingMaterialService } from './packaging-material.service';

describe('PackagingMaterialService', () => {
  let service: PackagingMaterialService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackagingMaterialService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
