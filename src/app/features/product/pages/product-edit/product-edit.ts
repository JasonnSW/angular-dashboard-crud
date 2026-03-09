import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product-services';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-edit.html',
})
export class ProductEdit implements OnInit {
  product!: Product;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProduct(this.id).subscribe((data: Product) => {
      this.product = data;
    });
  }

  submit() {
    this.productService.updateProduct(this.product).subscribe(() => {
      alert('Product updated');

      this.router.navigate(['/products']);
    });
  }
}
