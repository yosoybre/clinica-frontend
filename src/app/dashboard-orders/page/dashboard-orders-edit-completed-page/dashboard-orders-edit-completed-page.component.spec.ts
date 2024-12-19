import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardOrdersEditCompletedPageComponent } from './dashboard-orders-edit-completed-page.component';

describe('DashboardOrdersEditCompletedPageComponent', () => {
  let component: DashboardOrdersEditCompletedPageComponent;
  let fixture: ComponentFixture<DashboardOrdersEditCompletedPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardOrdersEditCompletedPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardOrdersEditCompletedPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
