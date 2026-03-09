import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product-services';
import { Product } from '../../models/product';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { Observable, BehaviorSubject, combineLatest, map, switchMap } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, Pagination],
  templateUrl: './product-list.html',
})
export class ProductList {
  limit = 6;

  private refresh$ = new BehaviorSubject<void>(undefined);
  private pageSubject = new BehaviorSubject<number>(1);

  page$ = this.pageSubject.asObservable();

  products$: Observable<Product[]> = this.refresh$.pipe(
    switchMap(() => this.productService.getProducts()),
  );

  paginatedProducts$: Observable<Product[]> = combineLatest([this.products$, this.page$]).pipe(
    map(([products, page]) => products.slice((page - 1) * this.limit, page * this.limit)),
  );

  totalPages$: Observable<number> = this.products$.pipe(
    map((products) => Math.ceil(products.length / this.limit)),
  );

  constructor(private productService: ProductService) {}

  changePage(page: number) {
    this.pageSubject.next(page);
  }

  deleteProduct(id: number) {
    if (confirm('Delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => {
        this.refresh$.next();
      });
    }
  }
}
