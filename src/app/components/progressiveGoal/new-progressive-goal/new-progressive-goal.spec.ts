import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewProgressiveGoal } from './new-progressive-goal';

describe('NewProgressiveGoal', () => {
  let component: NewProgressiveGoal;
  let fixture: ComponentFixture<NewProgressiveGoal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewProgressiveGoal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewProgressiveGoal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
