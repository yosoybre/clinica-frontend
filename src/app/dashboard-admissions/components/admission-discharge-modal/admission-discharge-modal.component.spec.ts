import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionDischargeModalComponent } from './admission-discharge-modal.component';

describe('AdmissionDischargeModalComponent', () => {
  let component: AdmissionDischargeModalComponent;
  let fixture: ComponentFixture<AdmissionDischargeModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmissionDischargeModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmissionDischargeModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
