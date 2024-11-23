import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardInventoryPageComponent } from './dashboard-inventory-page.component';

describe('DashboardInventoryPageComponent', () => {
  let component: DashboardInventoryPageComponent;
  let fixture: ComponentFixture<DashboardInventoryPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardInventoryPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardInventoryPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
