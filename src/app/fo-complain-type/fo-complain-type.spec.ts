import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoComplainType } from './fo-complain-type';

describe('FoComplainType', () => {
  let component: FoComplainType;
  let fixture: ComponentFixture<FoComplainType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoComplainType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoComplainType);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
