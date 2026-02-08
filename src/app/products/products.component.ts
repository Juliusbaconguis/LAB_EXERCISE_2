import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent, Product } from './product-card.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    <section class="products-section">
      <div class="products-container">
        <h2>Our Products</h2>
        <p class="section-subtitle">Discover our carefully selected collection</p>
        <div class="products-grid">
          <app-product-card *ngFor="let p of products" [product]="p"></app-product-card>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
    .products-section {
      padding: 4rem 2rem;
      background: var(--bg-color);
    }

    .products-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    h2 {
      text-align: center;
      color: var(--text-primary);
    }

    .section-subtitle {
      text-align: center;
      color: var(--text-secondary);
      margin-bottom: 3rem;
      font-size: 1.1rem;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 2rem;
    }

    @media (max-width: 768px) {
      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: 1.5rem;
      }

      h2 {
        font-size: 1.75rem;
      }
    }
    `,
  ],
})
export class ProductsComponent {
  products: Product[] = [
    { id: 1, name: 'White T-Shirt', price: 19.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop' },
    { id: 2, name: 'Red Sneakers', price: 59.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' },
    { id: 3, name: 'Shades', price: 12.5, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop' },
    { id: 4, name: 'Cargo Pants', price: 8.99, image: 'https://tse1.mm.bing.net/th/id/OIP.H84VuUmO4IOQiRNO3LnRPQHaLL?rs=1&pid=ImgDetMain&o=7&rm=3' },
  ];
}
