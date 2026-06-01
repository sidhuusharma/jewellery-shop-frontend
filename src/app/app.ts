import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Product } from './product';
import { ProductService } from './product.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  products: Product[] = [];

  product: Product = {
    name: '',
    category: '',
    weight: 0,
    price: 0,
    stockQuantity: 0
  };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  addProduct(): void {
    this.productService.addProduct(this.product).subscribe(() => {
      this.loadProducts();
      this.product = {
        name: '',
        category: '',
        weight: 0,
        price: 0,
        stockQuantity: 0
      };
    });
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  updatePrice(id: number, newPrice: string): void {
    const price = Number(newPrice);
    this.productService.updatePrice(id, price).subscribe(() => {
      this.loadProducts();
    });
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }
}
