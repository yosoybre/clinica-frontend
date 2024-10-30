import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardPeoplePageComponent } from './dashboard-people-page.component';

describe('DashboardPeoplePageComponent', () => {
  let component: DashboardPeoplePageComponent;
  let fixture: ComponentFixture<DashboardPeoplePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardPeoplePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardPeoplePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
