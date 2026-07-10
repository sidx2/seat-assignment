import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Seatassignment } from './seatassignment';

describe('Seatassignment', () => {
  let component: Seatassignment;
  let fixture: ComponentFixture<Seatassignment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seatassignment],
    }).compileComponents();

    fixture = TestBed.createComponent(Seatassignment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
