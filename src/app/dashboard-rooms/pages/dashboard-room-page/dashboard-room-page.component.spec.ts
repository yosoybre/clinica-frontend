import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardRoomPageComponent } from './dashboard-room-page.component';

describe('DashboardRoomPageComponent', () => {
  let component: DashboardRoomPageComponent;
  let fixture: ComponentFixture<DashboardRoomPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardRoomPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardRoomPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
