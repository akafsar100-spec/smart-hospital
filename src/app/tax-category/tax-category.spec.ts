import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxCategory } from './tax-category';

describe('TaxCategory', () => {
  let component: TaxCategory;
  let fixture: ComponentFixture<TaxCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaxCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaxCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
