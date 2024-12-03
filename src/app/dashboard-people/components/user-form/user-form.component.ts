import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Person } from '../../../shared/models/person.model';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, ActivatedRoute } from '@angular/router';
import { lastValueFrom, Subject, Subscription } from 'rxjs';
import { FormResponse } from '../../../shared/models/form-response.model';
import { AuthService } from '../../../auth/services/auth.service';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { LOGIN_METHODS } from '../../../shared/constants/login-methods.constant';
import { LoginMethodsComponent } from '../../../shared/components/login-methods/login-methods.component';
import { MatIconModule } from '@angular/material/icon';
import { PeopleFormHandler } from '../../../core/classes/people-form-handler.class';
import { Role } from '../../../core/enums/role.enum';
import { userCodeValidator } from '../../validators/user-code.validator';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatOptionModule,
    MatSelectModule,
    MatChipsModule,
    LoginMethodsComponent,
    MatIconModule,
  ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css',
})
export class UserFormComponent
  extends PeopleFormHandler<Person>
  implements OnChanges, OnDestroy
{
  @Input() personId: string = '';
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();

  private loginMethodsSubscription!: Subscription;
  isPasswordVisible = false;
  private destroy$ = new Subject<void>();

  public loginMethods = LOGIN_METHODS;

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    private authService: AuthService,
  ) {
    super(authService, route, router);
    authService.setPath('auth/register');
  }

  ngOnInit(): void {
    this.setForm();
    this.subscribeToEvents();
  }

  ngOnChanges({ personId }: SimpleChanges): void {
    if (personId && this.personId) {
      this.resourceId = this.personId;
      this.init(Role.User);
    }

  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());

    if (this.loginMethodsSubscription) {
      this.loginMethodsSubscription.unsubscribe();
    }
    this.destroy$.next();
    this.destroy$.complete();
  }

  private subscribeToEvents() {
    this.subscriptions.push(
      this.formResponse$.subscribe((response) => {
        if (response) {
          this.formResponse.emit(response);
        }
      }),
    );

    // Suscribirse a los cambios en login_methods para gestionar campos adicionales
    // @ts-ignore
    this.loginMethodsSubscription = this.form
      .get('login_methods')
      ?.valueChanges.subscribe((methods: string[]) => {
        this.toggleConditionalFields(methods);
      });
  }

  private setForm() {
    this.form = this.fb.group({
      login_methods: [['code'], Validators.required],
      code: [
        '',
        [Validators.pattern(/^\d{6}$/)],
        userCodeValidator(this.authService),
      ], // Validación para un código de 6 dígitos
      email: ['', [Validators.email]],
      password: [''],
      person_id: [this.resourceId || '', Validators.required],
    });

    if (!this.isEdition) {
      this.setDefaultValuesForCreation();
    } else {
      // Set Values for edition
    }
  }

  private setDefaultValuesForCreation() {
    this.getUniqueCode();
  }

  private toggleConditionalFields(methods: string[]): void {
    const codeControl = this.form.get('code');
    const emailControl = this.form.get('email');
    const passwordControl = this.form.get('password');

    if (methods.includes('code')) {
      codeControl?.setValidators([
        Validators.required,
        Validators.pattern(/^\d{6}$/),
      ]);
    } else {
      codeControl?.clearValidators();
    }
    codeControl?.updateValueAndValidity();

    if (methods.includes('credentials')) {
      emailControl?.setValidators([Validators.required, Validators.email]);
      passwordControl?.setValidators([Validators.required]);
    } else {
      emailControl?.clearValidators();
      passwordControl?.clearValidators();
    }
    emailControl?.updateValueAndValidity();
    passwordControl?.updateValueAndValidity();
  }

  private async getUniqueCode() {
    try {
      const { code } = await lastValueFrom(this.authService.getCode());
      this.form.get('code')?.setValue(code);
    } catch (e) {}
  }

  // Alterna la visibilidad de la contraseña
  togglePasswordVisibility(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  onCancelClick() {
    if (this.isEdition || this.router.url.includes('detail')) {
      return this.cancelClicked.emit(true);
    }

    this.onOmitClicked();
  }
}
