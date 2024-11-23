import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardProductsDetailPageComponent } from './dashboard-products-detail-page.component';

describe('DashboardProductsDetailPageComponent', () => {
  let component: DashboardProductsDetailPageComponent;
  let fixture: ComponentFixture<DashboardProductsDetailPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardProductsDetailPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardProductsDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
