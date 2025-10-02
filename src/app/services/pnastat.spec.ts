import { TestBed } from '@angular/core/testing';

import { Pnastat } from './pnastat';

describe('Pnastat', () => {
  let service: Pnastat;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pnastat);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
