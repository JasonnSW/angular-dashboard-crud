import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product-services';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-add.html',
})
export class ProductAdd {
  product: Product = {
    title: '',
    price: 0,
    description: '',
    category: '',
    image: '',
  };

  constructor(
    private productService: ProductService,
    private router: Router,
  ) {}

  submit() {
    this.productService.createProduct(this.product).subscribe(() => {
      alert('Product created');

      this.router.navigate(['/products']);
    });
  }
}
