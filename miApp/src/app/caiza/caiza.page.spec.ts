import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CaizaPage } from './caiza.page';

describe('CaizaPage', () => {
  let component: CaizaPage;
  let fixture: ComponentFixture<CaizaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CaizaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
