import Link from "next/link";
import ScrollAnimator from "@/components/ScrollAnimator";

export default function Home() {
  return (
    <>
      <ScrollAnimator />

      {/* ===== HERO SECTION ===== */}
      <section className="hero" id="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />

        <div className="container">
          <div className="hero-container">
            <div className="hero-content">


              <h1 className="hero-title fade-in-up">
                Dominate the <br />
                <span style={{ color: 'var(--accent-orange)' }}>Digital Landscape</span>
              </h1>

              <p className="hero-description fade-in-up">
                Gopinath.tech is your strategic partner for high-impact
                marketing, SEO mastery, and conversion-focused growth.
                Proven results driven by data, not just promises.
              </p>

              <div className="hero-buttons fade-in-up">
                <Link href="/contact" className="btn btn-primary" id="hero-cta">
                  Get a Free Strategy Call
                  <span className="btn-icon">→</span>
                </Link>
                <Link href="/services" className="btn btn-secondary" id="hero-services">
                  Core Services
                </Link>
              </div>

              <div className="hero-stats fade-in-up">
                <div className="hero-stat">
                  <div className="hero-stat-value">50+</div>
                  <div className="hero-stat-label">Successful Campaigns</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-value">100%</div>
                  <div className="hero-stat-label">Client Focus</div>
                </div>
              </div>
            </div>

            <div className="hero-visual fade-in-up">
              <img
                src="/images/hero_illustration.png"
                alt="Digital Marketing Illustration"
                className="hero-main-img"
                style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-lg)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="section" id="services-overview">
        <div className="container">
          <div className="text-center fade-in-up">
            <span className="section-label">What We Do</span>
            <h2 className="section-title">
              Services That <span className="gradient-text">Power Your Brand</span>
            </h2>
            <p className="section-subtitle mx-auto">
              We combine creativity, technology, and strategy to deliver results
              that matter to your business.
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card fade-in-up" id="service-digital-marketing">
              <div className="service-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
              </div>
              <h3>Digital Marketing</h3>
              <p>
                Data-driven marketing strategies that amplify your reach and
                convert audiences into loyal customers.
              </p>
              <div className="service-features">
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Social Media Marketing
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  SEO & SEM
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Content Strategy
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Paid Advertising
                </div>
              </div>
            </div>

            <div className="service-card fade-in-up" id="service-seo-analytics">
              <div className="service-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </div>
              <h3>SEO & Performance</h3>
              <p>
                Optimizing your search visibility and conversion rates to
                ensure your brand captures the highest quality traffic.
              </p>
              <div className="service-features">
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Technical SEO Audit
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Conversion Rate Optimization
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Performance Analytics
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Local & Global Scale
                </div>
              </div>
            </div>

            <div className="service-card fade-in-up" id="service-web-development">
              <div className="service-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
              </div>
              <h3>Web Development</h3>
              <p>
                Modern, responsive, and high-performance websites that leave a
                lasting impression on your visitors.
              </p>
              <div className="service-features">
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Custom Web Apps
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  E-Commerce Solutions
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  UI/UX Design
                </div>
                <div className="service-feature">
                  <span className="service-feature-check">✓</span>
                  Performance Optimization
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section" id="why-us" style={{ background: "var(--bg-secondary)" }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-content fade-in-up">
              <span className="section-label">Why Gopinath.tech</span>
              <h2 className="section-title">
                More Than Just a <span className="gradient-text">Marketing Agency</span>
              </h2>
              <p className="about-text">
                We don&apos;t just market your brand — we engineer its digital future.
                Our unique blend of marketing expertise, AI innovation, and
                development prowess means you get a partner who understands the
                full picture.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <div className="about-feature-icon blue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  </div>
                  <div>
                    <h4>Results-Driven Approach</h4>
                    <p>Every strategy is backed by data and designed for measurable outcomes.</p>
                  </div>
                </div>
                <div className="about-feature">
                  <div className="about-feature-icon purple">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  </div>
                  <div>
                    <h4>Cutting-Edge Technology</h4>
                    <p>We leverage the latest tools and AI to keep you ahead of the curve.</p>
                  </div>
                </div>
                <div className="about-feature">
                  <div className="about-feature-icon cyan">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                  </div>
                  <div>
                    <h4>Dedicated Partnership</h4>
                    <p>Your success is our mission. We work as an extension of your team.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-visual fade-in-up">
              <div className="about-card-main">
                <div className="about-card-title">G.</div>
                <div className="about-card-subtitle">
                  Innovation Meets Execution
                </div>
              </div>
              <div className="about-floating-cards">
                <div className="about-float-card">
                  <span className="float-card-icon">🚀</span>
                  Fast Delivery
                </div>
                <div className="about-float-card">
                  <span className="float-card-icon">💡</span>
                  Smart Solutions
                </div>
                <div className="about-float-card">
                  <span className="float-card-icon">📊</span>
                  Data Analytics
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROCESS SECTION ===== */}
      <section className="section" id="process">
        <div className="container">
          <div className="text-center fade-in-up">
            <span className="section-label">How We Work</span>
            <h2 className="section-title">
              Our Proven <span className="gradient-text">Process</span>
            </h2>
            <p className="section-subtitle mx-auto">
              A streamlined workflow that turns your vision into reality — efficiently and effectively.
            </p>
          </div>

          <div className="process-steps">
            <div className="process-step fade-in-up">
              <div className="process-step-number">01</div>
              <h3>Discovery</h3>
              <p>We dive deep into your business, goals, and target audience to understand what drives success.</p>
            </div>
            <div className="process-step fade-in-up">
              <div className="process-step-number">02</div>
              <h3>Strategy</h3>
              <p>Crafting a tailored plan that aligns your objectives with the right digital channels and tools.</p>
            </div>
            <div className="process-step fade-in-up">
              <div className="process-step-number">03</div>
              <h3>Execution</h3>
              <p>Our team brings the strategy to life with precision, creativity, and cutting-edge technology.</p>
            </div>
            <div className="process-step fade-in-up">
              <div className="process-step-number">04</div>
              <h3>Optimize</h3>
              <p>Continuous monitoring and optimization to ensure sustained growth and maximum impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section" id="testimonials" style={{ background: "var(--bg-secondary)" }}>
        <div className="container">
          <div className="text-center fade-in-up">
            <span className="section-label">Client Stories</span>
            <h2 className="section-title">
              What Our <span className="gradient-text">Clients Say</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Don&apos;t just take our word for it — hear from businesses we&apos;ve helped transform.
            </p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card fade-in-up">
              <div className="testimonial-stars">★ ★ ★ ★ ★</div>
              <p className="testimonial-text">
                &quot;Gopinath.tech completely transformed our online presence. Our social media engagement
                went up by 300% and we saw a significant increase in qualified leads.&quot;
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">RK</div>
                <div>
                  <div className="testimonial-name">Rahul Kumar</div>
                  <div className="testimonial-role">CEO, TechStart India</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card fade-in-up">
              <div className="testimonial-stars">★ ★ ★ ★ ★</div>
              <p className="testimonial-text">
                &quot;Their AI chatbot solution reduced our customer support response time by 80%.
                The team is incredibly skilled and responsive.&quot;
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">PS</div>
                <div>
                  <div className="testimonial-name">Priya Sharma</div>
                  <div className="testimonial-role">Founder, ShopEase</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card fade-in-up">
              <div className="testimonial-stars">★ ★ ★ ★ ★</div>
              <p className="testimonial-text">
                &quot;From SEO to website development, they handled everything flawlessly.
                Our website traffic has tripled since we started working together.&quot;
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">AM</div>
                <div>
                  <div className="testimonial-name">Aditya Mehta</div>
                  <div className="testimonial-role">Director, GreenLeaf Solutions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FUTURE VISION ===== */}
      <section className="section" id="future-roadmap">
        <div className="container text-center">
          <div className="fade-in-up">
            <span className="section-label">The Future of Gopinath.tech</span>
            <h2 className="section-title">
              Our <span className="gradient-text">Expansion Roadmap</span>
            </h2>
            <p className="section-subtitle mx-auto">
              We&apos;re evolving from a marketing powerhouse into a full-scale AI and Tech ecosystem.
            </p>
          </div>

          <div className="process-steps" style={{ marginTop: '64px' }}>
            <div className="process-step fade-in-up">
              <div className="process-step-number" style={{ opacity: 0.1 }}>2025</div>
              <h3>Marketing Mastery</h3>
              <p>Scaling brands through advanced SEO, performance marketing, and social engineering.</p>
            </div>
            <div className="process-step fade-in-up" style={{ border: '1px solid var(--border-glow)', background: 'rgba(59, 130, 246, 0.03)' }}>
              <div className="process-step-number" style={{ opacity: 0.3 }}>2026</div>
              <h3>AI Innovation</h3>
              <p>Expanding into AI-driven Voice Over and intelligent Chatbot ecosystems for next-gen automation.</p>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', marginTop: '8px', fontWeight: 'bold' }}>PLANNING PHASE</div>
            </div>
            <div className="process-step fade-in-up">
              <div className="process-step-number" style={{ opacity: 0.1 }}>2027</div>
              <h3>Scalable Tech</h3>
              <p>Building high-performance web architecture and enterprise-grade software solutions.</p>
            </div>
            <div className="process-step fade-in-up">
              <div className="process-step-number" style={{ opacity: 0.1 }}>2028</div>
              <h3>Full Digital Hub</h3>
              <p>A unified ecosystem where AI drives marketing and web experiences seamlessly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="cta-section" id="cta">
        <div className="container">
          <div className="cta-card fade-in-up">
            <h2 className="cta-title">
              Ready to <span className="gradient-text">Elevate</span> Your Business?
            </h2>
            <p className="cta-subtitle">
              Let&apos;s discuss how we can help you achieve your digital goals. Your
              success story starts here.
            </p>
            <div className="cta-buttons">
              <Link href="/contact" className="btn btn-primary" id="cta-contact">
                Get in Touch
                <span className="btn-icon">→</span>
              </Link>
              <Link href="/services" className="btn btn-secondary" id="cta-services">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
