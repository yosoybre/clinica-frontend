import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardOrdersDetailPageComponent } from './dashboard-orders-detail-page.component';

describe('DashboardOrdersDetailPageComponent', () => {
  let component: DashboardOrdersDetailPageComponent;
  let fixture: ComponentFixture<DashboardOrdersDetailPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardOrdersDetailPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardOrdersDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
