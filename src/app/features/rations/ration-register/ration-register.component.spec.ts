import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RationRegisterComponent } from './ration-register.component';

describe('RationRegisterComponent', () => {
  let component: RationRegisterComponent;
  let fixture: ComponentFixture<RationRegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RationRegisterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RationRegisterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
