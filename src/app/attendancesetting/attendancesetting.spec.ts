import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Attendancesetting } from './attendancesetting';

describe('Attendancesetting', () => {
  let component: Attendancesetting;
  let fixture: ComponentFixture<Attendancesetting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Attendancesetting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Attendancesetting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
