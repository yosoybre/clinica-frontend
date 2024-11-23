import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardOrdersEditPageComponent } from './dashboard-orders-edit-page.component';

describe('DashboardOrdersEditPageComponent', () => {
  let component: DashboardOrdersEditPageComponent;
  let fixture: ComponentFixture<DashboardOrdersEditPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardOrdersEditPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardOrdersEditPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
