import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UrgilezPage } from './urgilez.page';

describe('UrgilezPage', () => {
  let component: UrgilezPage;
  let fixture: ComponentFixture<UrgilezPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UrgilezPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
