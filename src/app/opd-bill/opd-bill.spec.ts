import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpdBill } from './opd-bill';

describe('OpdBill', () => {
  let component: OpdBill;
  let fixture: ComponentFixture<OpdBill>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpdBill]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpdBill);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
