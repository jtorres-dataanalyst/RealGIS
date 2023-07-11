import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmonViewComponent } from './admon-view.component';

describe('AdmonViewComponent', () => {
  let component: AdmonViewComponent;
  let fixture: ComponentFixture<AdmonViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdmonViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmonViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
