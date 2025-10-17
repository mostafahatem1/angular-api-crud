import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditGenre } from './add-edit-genre';

describe('AddEditGenre', () => {
  let component: AddEditGenre;
  let fixture: ComponentFixture<AddEditGenre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddEditGenre]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditGenre);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
