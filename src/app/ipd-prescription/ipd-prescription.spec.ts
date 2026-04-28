import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpdPrescription } from './ipd-prescription';

describe('IpdPrescription', () => {
  let component: IpdPrescription;
  let fixture: ComponentFixture<IpdPrescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpdPrescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpdPrescription);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
