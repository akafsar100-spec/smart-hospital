import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargeType } from './charge-type';

describe('ChargeType', () => {
  let component: ChargeType;
  let fixture: ComponentFixture<ChargeType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChargeType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChargeType);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
