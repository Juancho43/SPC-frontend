import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FullGoalComponent } from './full-goal.component';

describe('CompleteGoalComponent', () => {
  let component: FullGoalComponent;
  let fixture: ComponentFixture<FullGoalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FullGoalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FullGoalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
