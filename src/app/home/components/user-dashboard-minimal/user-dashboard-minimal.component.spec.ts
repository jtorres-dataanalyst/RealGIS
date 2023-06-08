import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDashboardMinimalComponent } from './user-dashboard-minimal.component';

describe('UserDashboardMinimalComponent', () => {
  let component: UserDashboardMinimalComponent;
  let fixture: ComponentFixture<UserDashboardMinimalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDashboardMinimalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDashboardMinimalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
