import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartAdd } from './cart-add';

describe('CartAdd', () => {
  let component: CartAdd;
  let fixture: ComponentFixture<CartAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartAdd],
    }).compileComponents();

    fixture = TestBed.createComponent(CartAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
