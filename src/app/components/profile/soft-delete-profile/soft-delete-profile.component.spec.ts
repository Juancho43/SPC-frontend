import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftDeleteProfileAlert } from './softdelete-profile.component';

describe('SoftdeleleProfile', () => {
  let component: SoftDeleteProfileAlert;
  let fixture: ComponentFixture<SoftDeleteProfileAlert>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoftDeleteProfileAlert]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoftDeleteProfileAlert);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
