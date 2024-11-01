import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardPersonDetailComponent } from './dashboard-person-detail.component';

describe('DashboardPersonDetailComponent', () => {
  let component: DashboardPersonDetailComponent;
  let fixture: ComponentFixture<DashboardPersonDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardPersonDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardPersonDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
