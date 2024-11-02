import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NurseProfileTabComponent } from './nurse-profile-tab.component';

describe('NurseProfileTabComponent', () => {
  let component: NurseProfileTabComponent;
  let fixture: ComponentFixture<NurseProfileTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NurseProfileTabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NurseProfileTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
