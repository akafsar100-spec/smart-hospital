import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BirthRecord } from './birth-record';

describe('BirthRecord', () => {
  let component: BirthRecord;
  let fixture: ComponentFixture<BirthRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BirthRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BirthRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
