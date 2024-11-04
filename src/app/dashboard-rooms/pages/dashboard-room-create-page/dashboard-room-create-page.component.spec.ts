import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardRoomCreatePageComponent } from './dashboard-room-create-page.component';

describe('DashboardRoomCreatePageComponent', () => {
  let component: DashboardRoomCreatePageComponent;
  let fixture: ComponentFixture<DashboardRoomCreatePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardRoomCreatePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardRoomCreatePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
