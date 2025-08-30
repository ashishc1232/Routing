import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyimpleComponent } from './dyimple.component';

describe('DyimpleComponent', () => {
  let component: DyimpleComponent;
  let fixture: ComponentFixture<DyimpleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DyimpleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DyimpleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
