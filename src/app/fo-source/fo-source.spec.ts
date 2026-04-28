import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoSource } from './fo-source';

describe('FoSource', () => {
  let component: FoSource;
  let fixture: ComponentFixture<FoSource>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoSource]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoSource);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
