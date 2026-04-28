import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmsSetting } from './sms-setting';

describe('SmsSetting', () => {
  let component: SmsSetting;
  let fixture: ComponentFixture<SmsSetting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmsSetting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmsSetting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
