import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { map, Observable } from 'rxjs';
import { Genre } from '../models/genre.model';

@Injectable({
  providedIn: 'root'
})
export class GenreService {
  private base = `${environment.apiBase}/genres`;

  constructor(private http: HttpClient) {}

 list(): Observable<Genre[]> {
  return this.http.get<{ status: string; data: Genre[]; code: number }>(this.base)
    .pipe(map(response => response.data));
}



  get(slugOrId: string): Observable<Genre> {
    return this.http.get<{ status: string; data: Genre; code: number }>(`${this.base}/${slugOrId}`)
      .pipe(map(response => response.data));
  }

  create(payload: Partial<Genre>): Observable<Genre> {
    return this.http.post<Genre>(this.base, payload);
  }

  update(slugOrId: string, payload: Partial<Genre>): Observable<Genre> {
    return this.http.put<Genre>(`${this.base}/${slugOrId}`, payload);
  }

  delete(slugOrId: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${slugOrId}`);
  }
}
