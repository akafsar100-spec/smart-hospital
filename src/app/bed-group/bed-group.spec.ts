import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BedGroup } from './bed-group';

describe('BedGroup', () => {
  let component: BedGroup;
  let fixture: ComponentFixture<BedGroup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BedGroup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BedGroup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
