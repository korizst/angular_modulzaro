import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VizsgaeredmenyekComponent } from './vizsgaeredmenyek.component';

describe('VizsgaeredmenyekComponent', () => {
  let component: VizsgaeredmenyekComponent;
  let fixture: ComponentFixture<VizsgaeredmenyekComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VizsgaeredmenyekComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VizsgaeredmenyekComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
