import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorProfileTabComponent } from './doctor-profile-tab.component';

describe('DoctorProfileTabComponent', () => {
  let component: DoctorProfileTabComponent;
  let fixture: ComponentFixture<DoctorProfileTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorProfileTabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorProfileTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
