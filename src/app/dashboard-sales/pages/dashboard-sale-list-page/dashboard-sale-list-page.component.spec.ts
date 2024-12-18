import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardSaleListPageComponent } from './dashboard-sale-list-page.component';

describe('DashboardSaleListPageComponent', () => {
  let component: DashboardSaleListPageComponent;
  let fixture: ComponentFixture<DashboardSaleListPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardSaleListPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardSaleListPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
