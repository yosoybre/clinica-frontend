import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardRoomDetailPageComponent } from './dashboard-room-detail-page.component';

describe('DashboardRoomDetailPageComponent', () => {
  let component: DashboardRoomDetailPageComponent;
  let fixture: ComponentFixture<DashboardRoomDetailPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardRoomDetailPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardRoomDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
