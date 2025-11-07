import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CancelGoalComponent} from './cancel-goal.component';

describe('CancelGoal', () => {
  let component: CancelGoalComponent;
  let fixture: ComponentFixture<CancelGoalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelGoalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelGoalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
