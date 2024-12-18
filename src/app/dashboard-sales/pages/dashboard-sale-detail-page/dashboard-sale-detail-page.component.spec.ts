import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardSaleDetailPageComponent } from './dashboard-sale-detail-page.component';

describe('DashboardSaleDetailPageComponent', () => {
  let component: DashboardSaleDetailPageComponent;
  let fixture: ComponentFixture<DashboardSaleDetailPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardSaleDetailPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardSaleDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
