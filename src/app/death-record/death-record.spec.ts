import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeathRecord } from './death-record';

describe('DeathRecord', () => {
  let component: DeathRecord;
  let fixture: ComponentFixture<DeathRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeathRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeathRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
