import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);
  private api = 'https://fakestoreapi.in/api/products/category';

  getCategories(): Observable<string[]> {
    return this.http.get<any>(this.api).pipe(
      map((res) => res.categories) 
    );
  }
}
