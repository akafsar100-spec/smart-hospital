import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Systemnotification } from './systemnotification';

describe('Systemnotification', () => {
  let component: Systemnotification;
  let fixture: ComponentFixture<Systemnotification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Systemnotification]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Systemnotification);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
