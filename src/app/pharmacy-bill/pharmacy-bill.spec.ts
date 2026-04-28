import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PharmacyBill } from './pharmacy-bill';

describe('PharmacyBill', () => {
  let component: PharmacyBill;
  let fixture: ComponentFixture<PharmacyBill>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PharmacyBill]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PharmacyBill);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
