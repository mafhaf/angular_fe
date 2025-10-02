import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PnastatList } from './pnastat-list';

describe('PnastatList', () => {
  let component: PnastatList;
  let fixture: ComponentFixture<PnastatList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PnastatList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PnastatList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
