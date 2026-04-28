import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DischargeCard } from './discharge-card';

describe('DischargeCard', () => {
  let component: DischargeCard;
  let fixture: ComponentFixture<DischargeCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DischargeCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DischargeCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
