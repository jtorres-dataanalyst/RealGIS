import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmonActiveComponent } from './admon-active.component';

describe('AdmonActiveComponent', () => {
  let component: AdmonActiveComponent;
  let fixture: ComponentFixture<AdmonActiveComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AdmonActiveComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdmonActiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
