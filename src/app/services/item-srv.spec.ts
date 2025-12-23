import { TestBed } from '@angular/core/testing';

import { ItemSrv } from './item';

describe('ItemSrv', () => {
  let service: ItemSrv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ItemSrv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
