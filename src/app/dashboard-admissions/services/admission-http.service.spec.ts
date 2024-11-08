import { TestBed } from '@angular/core/testing';

import { AdmissionHttpService } from './admission-http.service';

describe('AdmissionHttpService', () => {
  let service: AdmissionHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdmissionHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
