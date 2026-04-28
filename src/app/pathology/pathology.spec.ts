import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pathology } from './pathology';

describe('Pathology', () => {
  let component: Pathology;
  let fixture: ComponentFixture<Pathology>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pathology]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pathology);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
