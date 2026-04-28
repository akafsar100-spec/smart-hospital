import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrontCmsSetting } from './front-cms-setting';

describe('FrontCmsSetting', () => {
  let component: FrontCmsSetting;
  let fixture: ComponentFixture<FrontCmsSetting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FrontCmsSetting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FrontCmsSetting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
