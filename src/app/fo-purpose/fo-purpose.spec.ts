import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoPurpose } from './fo-purpose';

describe('FoPurpose', () => {
  let component: FoPurpose;
  let fixture: ComponentFixture<FoPurpose>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoPurpose]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoPurpose);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
