import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressiveGoalComponent } from './progressive-goal-component';

describe('ProgressiveGoalComponent', () => {
  let component: ProgressiveGoalComponent;
  let fixture: ComponentFixture<ProgressiveGoalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressiveGoalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgressiveGoalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
