import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { DUMMY_PRODUCTS } from './mocks/product.mock';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = 'https://fakestoreapi.com/products'; 

  constructor(private http: HttpClient) {}
  useMock = false;  

  getAll(): Observable<any[]> {
    if (this.useMock) {
      return of(DUMMY_PRODUCTS);
    }
    return this.http.get<any[]>(this.api);
  }

  getById(id: number): Observable<any> {
    if (this.useMock) {
      const product = DUMMY_PRODUCTS.find(p => p.id === id);
      return of(product || null);
    }
    return this.http.get<any>(`${this.api}/${id}`);
  }
}
