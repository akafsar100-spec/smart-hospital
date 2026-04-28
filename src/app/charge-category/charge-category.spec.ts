import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargeCategory } from './charge-category';

describe('ChargeCategory', () => {
  let component: ChargeCategory;
  let fixture: ComponentFixture<ChargeCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChargeCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChargeCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
