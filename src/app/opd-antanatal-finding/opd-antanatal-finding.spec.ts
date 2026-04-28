import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpdAntanatalFinding } from './opd-antanatal-finding';

describe('OpdAntanatalFinding', () => {
  let component: OpdAntanatalFinding;
  let fixture: ComponentFixture<OpdAntanatalFinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpdAntanatalFinding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpdAntanatalFinding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
