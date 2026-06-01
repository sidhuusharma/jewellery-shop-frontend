import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/addProduct`, product);
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/getProducts`);
  }

  updatePrice(id: number, newPrice: number): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/updatePrice/${id}/${newPrice}`, {});
  }

  deleteProduct(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/deleteProduct/${id}`, {
      responseType: 'text'
    });
  }
}
