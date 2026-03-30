import Link from "next/link";
import ScrollAnimator from "@/components/ScrollAnimator";

export const metadata = {
  title: "Our Services - Gopinath.tech",
  description:
    "Explore our comprehensive digital services — Digital Marketing, AI Solutions, and Web Development. We build the future of your business.",
};

export default function Services() {
  return (
    <>
      <ScrollAnimator />

      {/* ===== PAGE HERO ===== */}
      <section className="page-hero" id="services-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <div className="page-hero-content">
            <span className="section-label">Our Services</span>
            <h1 className="page-hero-title">
              Solutions That <span className="gradient-text">Drive Results</span>
            </h1>
            <p className="page-hero-subtitle">
              From brand awareness to AI automation — we provide end-to-end digital
              services tailored to your business needs.
            </p>
          </div>
        </div>
      </section>

      {/* ===== DIGITAL MARKETING ===== */}
      <section className="service-detail" id="digital-marketing-detail">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-content fade-in-up">
              <span className="section-label">Service 01</span>
              <h2>
                Digital <span className="gradient-text">Marketing</span>
              </h2>
              <p>
                Our data-driven marketing strategies are designed to maximize your
                ROI. We combine creative storytelling with analytical precision to
                build campaigns that resonate with your target audience and deliver
                measurable results.
              </p>
              <div className="service-detail-features">
                <div className="service-detail-feature">
                  <span className="check">✓</span>
                  Social Media Marketing & Management
                </div>
                <div className="service-detail-feature">
                  <span className="check">✓</span>
                  Search Engine Optimization (SEO)
                </div>
                <div className="service-detail-feature">
                  <span className="check">✓</span>
                  Performance Marketing
                </div>
                <div className="service-detail-feature">
                  <span className="check">✓</span>
                  Influencer Outreach
                </div>

              </div>
            </div>

            <div className="service-detail-visual fade-in-up">
              <div className="service-visual-icon">📈</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WEB DEVELOPMENT ===== */}
      <section className="service-detail" id="web-development-detail">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-content fade-in-up">
              <span className="section-label">Service 02</span>
              <h2>
                Web <span className="gradient-text">Development</span>
              </h2>
              <p>
                We build modern, fast, and beautiful websites that not only look
                stunning but also perform exceptionally. From landing pages to
                complex web applications — we bring your digital vision to life.
              </p>
              <div className="service-detail-features">
                <div className="service-detail-feature">
                  <span className="check">✓</span>
                  Custom Website Design & Development
                </div>
                <div className="service-detail-feature">
                  <span className="check">✓</span>
                  UI/UX Design
                </div>
                <div className="service-detail-feature">
                  <span className="check">✓</span>
                  Responsive & Mobile-First Design
                </div>
              </div>
            </div>

            <div className="service-detail-visual fade-in-up">
              <div className="service-visual-icon">💻</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== AI SOLUTIONS (FUTURE) ===== */}
      <section className="service-detail" id="ai-solutions-detail">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-content fade-in-up">
              <span className="section-label">Future Innovation</span>
              <h2>
                AI <span className="gradient-text">Solutions</span>
              </h2>
              <p>
                We are currently engineering the next generation of AI tools.
                Our roadmap includes advanced automation and intelligence
                designed to revolutionize how you interact with your customers.
              </p>
              <div className="service-detail-features">
                <div className="service-detail-feature" style={{ opacity: 0.8 }}>
                  <span className="check">●</span>
                  AI-Powered Voice Over (Coming Soon)
                </div>
                <div className="service-detail-feature" style={{ opacity: 0.8 }}>
                  <span className="check">●</span>
                  Custom Business Chatbots (Coming Soon)
                </div>

              </div>
            </div>

            <div className="service-detail-visual fade-in-up">
              <div className="service-visual-icon" style={{ filter: 'grayscale(1)', opacity: 0.5 }}>🤖</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section" id="services-cta">
        <div className="container">
          <div className="cta-card fade-in-up">
            <h2 className="cta-title">
              Need a Custom <span className="gradient-text">Solution</span>?
            </h2>
            <p className="cta-subtitle">
              We tailor our services to your unique needs. Let&apos;s discuss your
              project and find the perfect approach.
            </p>
            <div className="cta-buttons">
              <Link href="/contact" className="btn btn-primary" id="services-cta-btn">
                Discuss Your Project
                <span className="btn-icon">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
