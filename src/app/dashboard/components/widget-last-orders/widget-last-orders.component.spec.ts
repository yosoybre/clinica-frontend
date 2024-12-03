import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetLastOrdersComponent } from './widget-last-orders.component';

describe('WidgetLastOrdersComponent', () => {
  let component: WidgetLastOrdersComponent;
  let fixture: ComponentFixture<WidgetLastOrdersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetLastOrdersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WidgetLastOrdersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
