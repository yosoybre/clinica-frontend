import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardSaleCreatePageComponent } from './dashboard-sale-create-page.component';

describe('DashboardSaleCreatePageComponent', () => {
  let component: DashboardSaleCreatePageComponent;
  let fixture: ComponentFixture<DashboardSaleCreatePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardSaleCreatePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardSaleCreatePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
