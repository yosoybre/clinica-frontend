import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginCredentialsFormModalComponent } from './login-credentials-form-modal.component';

describe('LoginCredentialsFormModalComponent', () => {
  let component: LoginCredentialsFormModalComponent;
  let fixture: ComponentFixture<LoginCredentialsFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginCredentialsFormModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginCredentialsFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
