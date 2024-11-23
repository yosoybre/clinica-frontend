import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginMethodsFormModalComponent } from './login-methods-form-modal.component';

describe('LoginMethodsFormModalComponent', () => {
  let component: LoginMethodsFormModalComponent;
  let fixture: ComponentFixture<LoginMethodsFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginMethodsFormModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginMethodsFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
