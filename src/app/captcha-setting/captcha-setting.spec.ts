import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaptchaSetting } from './captcha-setting';

describe('CaptchaSetting', () => {
  let component: CaptchaSetting;
  let fixture: ComponentFixture<CaptchaSetting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaptchaSetting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CaptchaSetting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
