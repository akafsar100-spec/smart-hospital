import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpdPrescription } from './opd-prescription';

describe('OpdPrescription', () => {
  let component: OpdPrescription;
  let fixture: ComponentFixture<OpdPrescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpdPrescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpdPrescription);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
