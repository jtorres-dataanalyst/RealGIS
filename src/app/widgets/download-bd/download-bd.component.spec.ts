import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadBdComponent } from './download-bd.component';

describe('DownloadBdComponent', () => {
  let component: DownloadBdComponent;
  let fixture: ComponentFixture<DownloadBdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DownloadBdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DownloadBdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
