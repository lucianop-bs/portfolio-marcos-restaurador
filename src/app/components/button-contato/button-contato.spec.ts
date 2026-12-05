import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonContato } from './button-contato';

describe('ButtonContato', () => {
  let component: ButtonContato;
  let fixture: ComponentFixture<ButtonContato>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonContato],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonContato);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
