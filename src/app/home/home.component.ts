import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductsComponent } from '../products/products.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, ProductsComponent],
  template: `
    <section class="hero">
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title">Welcome to Julius Shop</h1>
          <p class="hero-subtitle">Discover amazing products with a modern shopping experience</p>
          <div class="hero-buttons">
            <a routerLink="/products" class="btn btn-primary">Shop Now</a>
            <a routerLink="/contact" class="btn btn-secondary">Get in Touch</a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-decoration">🛒</div>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="features-container">
        <h2>Why Choose Us</h2>
        <div class="features-grid">
          <div class="feature-card">
            <span class="feature-icon">⚡</span>
            <h3>Fast Shipping</h3>
            <p>Quick and reliable delivery to your doorstep</p>
          </div>
          <div class="feature-card">
            <span class="feature-icon">🛡️</span>
            <h3>Secure</h3>
            <p>Your data and transactions are protected</p>
          </div>
          <div class="feature-card">
            <span class="feature-icon">💳</span>
            <h3>Easy Payment</h3>
            <p>Multiple payment options available</p>
          </div>
          <div class="feature-card">
            <span class="feature-icon">🎁</span>
            <h3>Great Deals</h3>
            <p>Amazing prices and exclusive offers</p>
          </div>
        </div>
      </div>
    </section>

    <!-- include products component on home page -->
    <app-products></app-products>
  `,
  styles: [
    `
    .hero {
      background: linear-gradient(135deg, #667eea 0%, #D3D3D3 100%);
      color: white;
      padding: 6rem 2rem;
      min-height: 600px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .hero-container {
      max-width: 1200px;
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
    }

    .hero-content {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      line-height: 1.1;
      margin: 0;
      color: white;
    }

    .hero-subtitle {
      font-size: 1.3rem;
      color: rgba(255, 255, 255, 0.9);
      margin: 0;
    }

    .hero-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-top: 1.5rem;
    }

    .btn {
      padding: 1rem 2rem;
      border-radius: 8px;
      font-weight: 600;
      font-size: 1rem;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s ease;
      cursor: pointer;
      border: none;
      text-align: center;
    }

    .btn-primary {
      background: white;
      color: #667eea;
    }

    .btn-primary:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: 2px solid white;
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-4px);
    }

    .hero-visual {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .hero-decoration {
      font-size: 10rem;
      opacity: 0.9;
      animation: float 6s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-30px); }
    }

    .features {
      padding: 5rem 2rem;
      background: var(--bg-color);
    }

    .features-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .features-container h2 {
      text-align: center;
      color: var(--text-primary);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }

    .feature-card {
      background: var(--card-bg);
      padding: 2rem;
      border-radius: 12px;
      text-align: center;
      border: 1px solid var(--border-color);
      transition: all 0.3s ease;
      box-shadow: var(--shadow);
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-lg);
      border-color: var(--primary-color);
    }

    .feature-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 1rem;
    }

    .feature-card h3 {
      color: var(--text-primary);
      margin: 0 0 0.5rem 0;
    }

    .feature-card p {
      color: var(--text-secondary);
      margin: 0;
    }

    @media (max-width: 768px) {
      .hero {
        padding: 3rem 2rem;
        min-height: auto;
      }

      .hero-container {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-subtitle {
        font-size: 1.1rem;
      }

      .hero-decoration {
        font-size: 6rem;
      }

      .features {
        padding: 3rem 1rem;
      }
    }
    `,
  ],
})
export class HomeComponent {}
