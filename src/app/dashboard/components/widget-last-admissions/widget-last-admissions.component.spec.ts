import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetLastAdmissionsComponent } from './widget-last-admissions.component';

describe('WidgetLastAdmissionsComponent', () => {
  let component: WidgetLastAdmissionsComponent;
  let fixture: ComponentFixture<WidgetLastAdmissionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetLastAdmissionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WidgetLastAdmissionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
