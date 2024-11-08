import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectableListModalComponent } from './selectable-list-modal.component';

describe('SelectableListModalComponent', () => {
  let component: SelectableListModalComponent;
  let fixture: ComponentFixture<SelectableListModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectableListModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectableListModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
