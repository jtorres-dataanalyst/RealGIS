import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TcFormComponent } from './tc-form.component';

describe('TcFormComponent', () => {
  let component: TcFormComponent;
  let fixture: ComponentFixture<TcFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TcFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TcFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
