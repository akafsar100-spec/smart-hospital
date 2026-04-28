import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemUpdate } from './system-update';

describe('SystemUpdate', () => {
  let component: SystemUpdate;
  let fixture: ComponentFixture<SystemUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SystemUpdate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
