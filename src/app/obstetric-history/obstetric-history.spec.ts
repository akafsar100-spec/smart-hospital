import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObstetricHistory } from './obstetric-history';

describe('ObstetricHistory', () => {
  let component: ObstetricHistory;
  let fixture: ComponentFixture<ObstetricHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObstetricHistory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObstetricHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
