import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CompleteGoal} from './complete-goal';

describe('CompleteGoal', () => {
  let component: CompleteGoal;
  let fixture: ComponentFixture<CompleteGoal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompleteGoal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompleteGoal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
