import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPanoramicComponent } from './view-panoramic.component';

describe('ViewPanoramicComponent', () => {
  let component: ViewPanoramicComponent;
  let fixture: ComponentFixture<ViewPanoramicComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewPanoramicComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewPanoramicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
