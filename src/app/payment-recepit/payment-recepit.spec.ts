import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentRecepit } from './payment-recepit';

describe('PaymentRecepit', () => {
  let component: PaymentRecepit;
  let fixture: ComponentFixture<PaymentRecepit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentRecepit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentRecepit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
