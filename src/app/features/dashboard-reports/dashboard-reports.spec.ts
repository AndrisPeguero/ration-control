/// <reference types="vitest" />
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardReportsComponent } from './dashboard-reports';

describe('DashboardReportsComponent', () => {
  let component: DashboardReportsComponent;
  let fixture: ComponentFixture<DashboardReportsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardReportsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardReportsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
