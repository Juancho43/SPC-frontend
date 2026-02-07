import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditProgressiveGoal } from './edit-progressive-goal';

describe('EditProgressiveGoal', () => {
  let component: EditProgressiveGoal;
  let fixture: ComponentFixture<EditProgressiveGoal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditProgressiveGoal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditProgressiveGoal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
