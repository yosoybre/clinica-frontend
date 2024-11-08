import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardAdmissionCreatePageComponent } from './dashboard-admission-create-page.component';

describe('DashboardAdmissionCreatePageComponent', () => {
  let component: DashboardAdmissionCreatePageComponent;
  let fixture: ComponentFixture<DashboardAdmissionCreatePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardAdmissionCreatePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardAdmissionCreatePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
