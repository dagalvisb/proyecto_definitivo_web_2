import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Admitidos } from './admitidos';

describe('Admitidos', () => {
  let component: Admitidos;
  let fixture: ComponentFixture<Admitidos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Admitidos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Admitidos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
