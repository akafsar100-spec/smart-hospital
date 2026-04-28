import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModuleSidebar } from './module-sidebar';

describe('ModuleSidebar', () => {
  let component: ModuleSidebar;
  let fixture: ComponentFixture<ModuleSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModuleSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModuleSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
