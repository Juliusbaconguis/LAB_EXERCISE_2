import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  template: `
    <section class="contact-section">
      <div class="contact-container">
        <h2>Get in Touch</h2>
        <p class="contact-subtitle">We'd love to hear from you. Send us a message!</p>

        <div class="contact-content">
          <div class="contact-info">
            <div class="info-item">
              <span class="info-icon">📧</span>
              <div>
                <h3>Email</h3>
                <p><a href="mailto:hello@myangularshop.example">hello@myangularshop.example</a></p>
              </div>
            </div>
            <div class="info-item">
              <span class="info-icon">📍</span>
              <div>
                <h3>Location</h3>
                <p>Online Store</p>
              </div>
            </div>
            <div class="info-item">
              <span class="info-icon">⏰</span>
              <div>
                <h3>Hours</h3>
                <p>24/7 Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
    .contact-section {
      padding: 4rem 2rem;
      background: var(--bg-color);
    }

    .contact-container {
      max-width: 800px;
      margin: 0 auto;
      text-align: center;
    }

    h2 {
      color: var(--text-primary);
    }

    .contact-subtitle {
      color: var(--text-secondary);
      font-size: 1.1rem;
      margin-bottom: 3rem;
    }

    .contact-content {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 2rem;
      box-shadow: var(--shadow);
    }

    .contact-info {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
    }

    .info-item {
      padding: 1.5rem;
      border-radius: 8px;
      background: var(--bg-color);
      transition: all 0.3s ease;
    }

    .info-item:hover {
      background: #f0f4ff;
      transform: translateY(-4px);
    }

    .info-icon {
      font-size: 2.5rem;
      display: block;
      margin-bottom: 1rem;
    }

    .info-item h3 {
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .info-item p {
      color: var(--text-secondary);
      margin: 0;
    }

    .info-item a {
      color: var(--primary-color);
      font-weight: 600;
    }

    .info-item a:hover {
      color: var(--primary-dark);
    }

    @media (max-width: 768px) {
      .contact-section {
        padding: 2rem 1rem;
      }

      .contact-info {
        grid-template-columns: 1fr;
      }
    }
    `,
  ],
})
export class ContactComponent {}
