import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<Product[]>(`${this.apiUrl}`, {
      headers: {
        'Cache-Control': 'no-cache',
      },
    });
  }

  getProduct(id: number) {
    return this.http.get<Product>(`${this.apiUrl}/${id}`, {
      headers: {
        'Cache-Control': 'no-cache',
      },
    });
  }

  createProduct(product: Product) {
    return this.http.post<Product>(`${this.apiUrl}`, product);
  }

  updateProduct(product: Product) {
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product);
  }
  deleteProduct(id: number) {
    return this.http.delete<Product>(`${this.apiUrl}/${id}`);
  }
}
