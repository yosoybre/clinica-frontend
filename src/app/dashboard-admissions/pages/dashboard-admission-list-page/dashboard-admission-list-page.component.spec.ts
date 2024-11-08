import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardAdmissionListPageComponent } from './dashboard-admission-list-page.component';

describe('DashboardAdmissionListPageComponent', () => {
  let component: DashboardAdmissionListPageComponent;
  let fixture: ComponentFixture<DashboardAdmissionListPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardAdmissionListPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardAdmissionListPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
