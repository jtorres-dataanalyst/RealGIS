import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchCoordinatesComponent } from './search-coordinates.component';

describe('SearchCoordinatesComponent', () => {
  let component: SearchCoordinatesComponent;
  let fixture: ComponentFixture<SearchCoordinatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchCoordinatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchCoordinatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
