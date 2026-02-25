import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
  available?: boolean; // optional availability flag
  stock?: number; // number of items in stock
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-card">
      <div class="product-image">
        <img *ngIf="product.image" [src]="product.image" [alt]="product.name" class="product-img">
        <span *ngIf="!product.image" class="product-icon">📦</span>
      </div>
      <div class="product-content">
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-price">{{ product.price | currency }}</p>
        <!-- availability indicator based on stock -->
        <p *ngIf="product.stock !== undefined && product.stock > 0; else outStock" class="availability">Available</p>
        <ng-template #outStock>
          <p class="out-stock">Out of Stock</p>
        </ng-template>
        <!-- show stock count if provided -->
        <p *ngIf="product.stock !== undefined" class="stock">Stock: {{ product.stock }}</p>
        <button class="add-to-cart" (click)="onAdd()" [disabled]="product.stock !== undefined && product.stock <= 0">
          {{ (product.stock !== undefined && product.stock <= 0) ? 'Sold Out' : 'Add to Cart' }}
        </button>
      </div>
    </div>
  `,
  styles: [
    `
    .product-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      overflow: hidden;
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
      min-width: 200px;
      box-shadow: var(--shadow);
    }

    .product-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-lg);
      border-color: var(--primary-color);
    }

    .product-image {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      height: 150px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    .product-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      color: white;
    }

    .product-icon {
      font-size: 3rem;
    }

    .product-content {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      flex-grow: 1;
    }

    .product-name {
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
    }

    .product-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
      margin: 0;
    }

    .availability {
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin: 0;
    }

    .out-stock {
      font-size: 0.9rem;
      color: red;
      margin: 0;
    }

    .stock {
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin: 0;
    }

    .add-to-cart {
      background: var(--primary-color);
      color: white;
      border: none;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      font-weight: 600;
      transition: all 0.3s ease;
      margin-top: auto;
    }

    .add-to-cart:hover {
      background: var(--primary-dark);
      transform: scale(1.05);
    }

    .add-to-cart:active {
      transform: scale(0.98);
    }
    `,
  ],
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() add = new EventEmitter<void>();

  onAdd() {
    this.add.emit();
  }
}
