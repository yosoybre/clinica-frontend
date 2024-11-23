import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardOrdersCreatePageComponent } from './dashboard-orders-create-page.component';

describe('DashboardOrdersCreatePageComponent', () => {
  let component: DashboardOrdersCreatePageComponent;
  let fixture: ComponentFixture<DashboardOrdersCreatePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardOrdersCreatePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardOrdersCreatePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
