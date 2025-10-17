import { Component, OnInit, ViewChild } from '@angular/core';
import { GenreService } from '../services/genre';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Genre } from '../models/genre.model';

@Component({
 selector: 'app-genres',
  standalone: false,
  templateUrl: './genres.html',
  styleUrls: ['./genres.css']
})
export class Genres implements OnInit {
  displayedColumns = ['name', 'slug', 'description', 'actions'];
  dataSource = new MatTableDataSource<Genre>([]);
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private genreService: GenreService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.genreService.list().subscribe({
      next: (res) => {
        this.dataSource.data = res;

        setTimeout(() => { // ensure paginator exists
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        });
        this.loading = false;
      },
      error: () => {
        this.snack.open('Failed to fetch genres', 'Close', { duration: 3000 });
        this.loading = false;
      },
    });
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  add() {
    this.router.navigate(['genres/add']);
  }

  edit(row: Genre) {
    const idOrSlug = row.slug ?? row.id;
    this.router.navigate(['genres/edit', idOrSlug]);
  }

  remove(row: Genre) {
    if (!confirm(`Do you want to delete the genre "${row.name}"?`)) return;
    const idOrSlug = row.slug ?? row.id;
    this.genreService.delete(idOrSlug as string).subscribe({
      next: () => {
        this.snack.open('Successfully deleted', 'Close', { duration: 2000 });
        this.load();
      },
      error: () => {
        this.snack.open('Failed to delete', 'Close', { duration: 3000 });
      }
    });
  }
}
