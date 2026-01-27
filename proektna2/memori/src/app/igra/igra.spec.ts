import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Igra } from './igra';

describe('Igra', () => {
  let component: Igra;
  let fixture: ComponentFixture<Igra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Igra]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Igra);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
