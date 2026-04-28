import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BedType } from './bed-type';

describe('BedType', () => {
  let component: BedType;
  let fixture: ComponentFixture<BedType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BedType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BedType);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
