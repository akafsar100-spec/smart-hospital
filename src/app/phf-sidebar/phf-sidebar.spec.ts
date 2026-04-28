import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhfSidebar } from './phf-sidebar';

describe('PhfSidebar', () => {
  let component: PhfSidebar;
  let fixture: ComponentFixture<PhfSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhfSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhfSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
