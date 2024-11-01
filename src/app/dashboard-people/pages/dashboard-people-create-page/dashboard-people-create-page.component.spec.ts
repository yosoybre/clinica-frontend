import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardPeopleCreatePageComponent } from './dashboard-people-create-page.component';

describe('DashboardPeopleCreatePageComponent', () => {
  let component: DashboardPeopleCreatePageComponent;
  let fixture: ComponentFixture<DashboardPeopleCreatePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardPeopleCreatePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardPeopleCreatePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
