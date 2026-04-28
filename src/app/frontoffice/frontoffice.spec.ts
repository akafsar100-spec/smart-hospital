import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Frontoffice } from './frontoffice';

describe('Frontoffice', () => {
  let component: Frontoffice;
  let fixture: ComponentFixture<Frontoffice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Frontoffice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Frontoffice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
