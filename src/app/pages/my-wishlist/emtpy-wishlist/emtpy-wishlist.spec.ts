import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmtpyWishlist } from './emtpy-wishlist';

describe('EmtpyWishlist', () => {
  let component: EmtpyWishlist;
  let fixture: ComponentFixture<EmtpyWishlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmtpyWishlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmtpyWishlist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
