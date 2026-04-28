import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhfAppointment } from './phf-appointment';

describe('PhfAppointment', () => {
  let component: PhfAppointment;
  let fixture: ComponentFixture<PhfAppointment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhfAppointment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhfAppointment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
