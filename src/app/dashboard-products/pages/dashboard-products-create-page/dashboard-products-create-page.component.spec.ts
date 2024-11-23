import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardProductsCreatePageComponent } from './dashboard-products-create-page.component';

describe('DashboardProductsCreatePageComponent', () => {
  let component: DashboardProductsCreatePageComponent;
  let fixture: ComponentFixture<DashboardProductsCreatePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardProductsCreatePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardProductsCreatePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
