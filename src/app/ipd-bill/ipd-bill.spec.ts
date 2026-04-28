import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpdBill } from './ipd-bill';

describe('IpdBill', () => {
  let component: IpdBill;
  let fixture: ComponentFixture<IpdBill>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpdBill]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpdBill);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
