import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Generalsetting } from './generalsetting';

describe('Generalsetting', () => {
  let component: Generalsetting;
  let fixture: ComponentFixture<Generalsetting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Generalsetting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Generalsetting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
