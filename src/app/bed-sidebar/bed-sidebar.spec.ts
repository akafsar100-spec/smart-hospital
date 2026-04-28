import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BedSidebar } from './bed-sidebar';

describe('BedSidebar', () => {
  let component: BedSidebar;
  let fixture: ComponentFixture<BedSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BedSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BedSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
