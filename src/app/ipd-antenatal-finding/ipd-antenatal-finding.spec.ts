import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpdAntenatalFinding } from './ipd-antenatal-finding';

describe('IpdAntenatalFinding', () => {
  let component: IpdAntenatalFinding;
  let fixture: ComponentFixture<IpdAntenatalFinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpdAntenatalFinding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpdAntenatalFinding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
