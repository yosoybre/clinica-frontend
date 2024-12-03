import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardAccessDeniedComponent } from './dashboard-access-denied.component';

describe('DashboardAccessDeniedComponent', () => {
  let component: DashboardAccessDeniedComponent;
  let fixture: ComponentFixture<DashboardAccessDeniedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardAccessDeniedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardAccessDeniedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
