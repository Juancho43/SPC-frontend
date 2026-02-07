import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubGoal } from './sub-goal';

describe('SubGoal', () => {
  let component: SubGoal;
  let fixture: ComponentFixture<SubGoal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubGoal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubGoal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
