import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoSidebar } from './fo-sidebar';

describe('FoSidebar', () => {
  let component: FoSidebar;
  let fixture: ComponentFixture<FoSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
