import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-section">
          <h4>Angular Shop</h4>
          <p>Your trusted online shopping destination</p>
        </div>
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Follow Us</h4>
          <p>🌐 Online 24/7</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Julius Shop. All rights reserved. Made with <span>❤️</span></p>
      </div>
    </footer>
  `,
  styles: [
    `
    .footer {
      background: var(--text-primary);
      color: white;
      padding: 3rem 2rem 1rem;
      margin-top: auto;
    }

    .footer-container {
      max-width: 1200px;
      margin: 0 auto 2rem;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
    }

    .footer-section h4 {
      color: white;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }

    .footer-section p {
      color: rgba(255, 255, 255, 0.8);
      margin: 0;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-section li {
      margin-bottom: 0.5rem;
    }

    .footer-section a {
      color: rgba(255, 255, 255, 0.8);
      transition: color 0.3s ease;
    }

    .footer-section a:hover {
      color: var(--primary-color);
    }

    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 1.5rem;
      text-align: center;
      color: rgba(255, 255, 255, 0.7);
    }

    .footer-bottom p {
      margin: 0;
      color: rgba(255, 255, 255, 0.7);
    }

    .footer-bottom span {
      animation: heartbeat 1.5s ease-in-out infinite;
    }

    @keyframes heartbeat {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }

    @media (max-width: 768px) {
      .footer {
        padding: 2rem 1rem 1rem;
      }

      .footer-container {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }
    `,
  ],
})
export class FooterComponent {}
