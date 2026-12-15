import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MendozaPage } from './mendoza.page';

describe('MendozaPage', () => {
  let component: MendozaPage;
  let fixture: ComponentFixture<MendozaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MendozaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
