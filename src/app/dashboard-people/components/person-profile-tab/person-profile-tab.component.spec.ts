import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonProfileTabComponent } from './person-profile-tab.component';

describe('PersonProfileTabComponent', () => {
  let component: PersonProfileTabComponent;
  let fixture: ComponentFixture<PersonProfileTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonProfileTabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonProfileTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
