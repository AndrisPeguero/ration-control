import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RationHistoryComponent } from './ration-history.component';

describe('RationHistoryComponent', () => {
  let component: RationHistoryComponent;
  let fixture: ComponentFixture<RationHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RationHistoryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RationHistoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
