import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardAdmissionDetailPageComponent } from './dashboard-admission-detail-page.component';

describe('DashboardAdmissionDetailPageComponent', () => {
  let component: DashboardAdmissionDetailPageComponent;
  let fixture: ComponentFixture<DashboardAdmissionDetailPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardAdmissionDetailPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardAdmissionDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
