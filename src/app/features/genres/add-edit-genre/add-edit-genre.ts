// src/app/features/genres/add-edit-genre/add-edit-genre.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { GenreService } from '../services/genre';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-edit-genre',
  standalone: false,
  templateUrl: './add-edit-genre.html',
  styleUrl: './add-edit-genre.css'
})
export class AddEditGenre implements OnInit {

  isEdit = false;
  slugOrId: string | null = null;
  loading = false;

form: any;

constructor(
  private fb: FormBuilder,
  private genreService: GenreService,
  private route: ActivatedRoute,
  private router: Router,
  private snack: MatSnackBar
) {
  this.form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: ['']
  });
}

  ngOnInit(): void {
    this.slugOrId = this.route.snapshot.paramMap.get('slug');
    if (this.slugOrId) {
      this.isEdit = true;
      this.loading = true;
      this.genreService.get(this.slugOrId).subscribe({
        next: (g) => {
          this.form.patchValue(g);
          this.loading = false;
        },
        error: () => {
          this.snack.open('Failed to fetch data', 'Close', { duration: 3000 });
          this.loading = false;
        }
      });
    }
  }

  submit() {
    if (this.form.invalid) return;
    const payload = this.form.value;
    this.loading = true;

    if (this.isEdit && this.slugOrId) {
      this.genreService.update(this.slugOrId, payload).subscribe({
        next: () => {
          this.snack.open('Successfully updated', 'Close', { duration: 2000 });
          this.router.navigate(['genres']);
        },
        error: () => {
          this.snack.open('Update failed', 'Close', { duration: 3000 });
          this.loading = false;
        }
      });
    } else {
      this.genreService.create(payload).subscribe({
        next: () => {
          this.snack.open('Successfully created', 'Close', { duration: 2000 });
          this.router.navigate(['genres']);
        },
        error: () => {
          this.snack.open('Creation failed', 'Close', { duration: 3000 });
          this.loading = false;
        }
      });
    }
  }

  public goToGenres() {
    this.router.navigate(['genres']);
  }
}
