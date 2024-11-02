import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceptionistProfileTabComponent } from './receptionist-profile-tab.component';

describe('ReceptionistProfileTabComponent', () => {
  let component: ReceptionistProfileTabComponent;
  let fixture: ComponentFixture<ReceptionistProfileTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReceptionistProfileTabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReceptionistProfileTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
