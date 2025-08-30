import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DycreationComponent } from './dycreation.component';

describe('DycreationComponent', () => {
  let component: DycreationComponent;
  let fixture: ComponentFixture<DycreationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DycreationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DycreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
