import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressiveGoalForm } from './progressive-goal-form';

describe('ProgressiveGoalForm', () => {
  let component: ProgressiveGoalForm;
  let fixture: ComponentFixture<ProgressiveGoalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressiveGoalForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgressiveGoalForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
