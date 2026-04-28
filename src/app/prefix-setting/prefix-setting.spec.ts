import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrefixSetting } from './prefix-setting';

describe('PrefixSetting', () => {
  let component: PrefixSetting;
  let fixture: ComponentFixture<PrefixSetting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrefixSetting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrefixSetting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
