import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginCodeFormModalComponent } from './login-code-form-modal.component';

describe('LoginCodeFormModalComponent', () => {
  let component: LoginCodeFormModalComponent;
  let fixture: ComponentFixture<LoginCodeFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginCodeFormModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginCodeFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
