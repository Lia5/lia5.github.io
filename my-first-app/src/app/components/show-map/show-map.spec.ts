import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowMap } from './show-map';

describe('ShowMap', () => {
  let component: ShowMap;
  let fixture: ComponentFixture<ShowMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowMap],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
