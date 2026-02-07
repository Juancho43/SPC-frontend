import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewProgress } from './new-progress';

describe('NewProgress', () => {
  let component: NewProgress;
  let fixture: ComponentFixture<NewProgress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewProgress]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewProgress);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
