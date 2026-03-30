import ScrollAnimator from "@/components/ScrollAnimator";

export const metadata = {
  title: "About Us - Gopinath.tech",
  description:
    "Learn about Gopinath.tech — a forward-thinking digital agency combining marketing expertise, AI innovation, and web development.",
};

export default function About() {
  return (
    <>
      <ScrollAnimator />

      {/* ===== PAGE HERO ===== */}
      <section className="page-hero" id="about-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <div className="page-hero-content">
            <span className="section-label">About Us</span>
            <h1 className="page-hero-title">
              The <span className="gradient-text">Team Behind</span> Your Growth
            </h1>
            <p className="page-hero-subtitle">
              We&apos;re a passionate team of marketers, developers, and AI enthusiasts
              dedicated to helping businesses thrive in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* ===== STORY ===== */}
      <section className="section" id="our-story">
        <div className="container">
          <div className="about-grid">
            <div className="about-content fade-in-up">
              <span className="section-label">Our Story</span>
              <h2 className="section-title">
                Born From a Vision to <span className="gradient-text">Democratize Digital</span>
              </h2>
              <p className="about-text">
                Gopinath.tech was founded with a simple yet powerful belief — every
                business, regardless of size, deserves access to world-class digital
                services. We started as a digital marketing agency and quickly evolved
                into a full-stack digital solutions provider.
              </p>
              <p className="about-text">
                Today, we combine the art of marketing with the science of AI and the
                craft of web development to deliver holistic digital experiences. Our
                approach is rooted in innovation, transparency, and measurable results.
              </p>
            </div>

            <div className="about-visual fade-in-up">
              <div className="about-card-main">
                <div className="about-card-title" style={{ fontSize: "3rem" }}>
                  🚀
                </div>
                <div className="about-card-subtitle" style={{ marginTop: "20px", fontSize: "1.3rem", fontWeight: "700", fontFamily: "var(--font-heading)" }}>
                  Innovation First
                </div>
                <p style={{ color: "var(--text-secondary)", marginTop: "12px", fontSize: "0.95rem", lineHeight: "1.7" }}>
                  We push boundaries to deliver solutions that don&apos;t just meet expectations — they exceed them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MISSION & VISION ===== */}
      <section className="section" id="mission-vision" style={{ background: "var(--bg-secondary)" }}>
        <div className="container">
          <div className="text-center fade-in-up">
            <span className="section-label">Our Purpose</span>
            <h2 className="section-title">
              Mission & <span className="gradient-text">Vision</span>
            </h2>
          </div>

          <div className="mission-grid">
            <div className="mission-card fade-in-up" id="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To empower businesses with innovative digital strategies and
                technology solutions that drive measurable growth, build brand
                authority, and create lasting impact in the digital landscape.
              </p>
            </div>

            <div className="mission-card fade-in-up" id="vision-card">
              <div className="mission-icon">🔭</div>
              <h3>Our Vision</h3>
              <p>
                To become the most trusted digital partner for businesses
                worldwide, leading the convergence of marketing, artificial
                intelligence, and web technology to shape the future of digital
                commerce.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="section" id="values">
        <div className="container">
          <div className="text-center fade-in-up">
            <span className="section-label">What Drives Us</span>
            <h2 className="section-title">
              Our Core <span className="gradient-text">Values</span>
            </h2>
            <p className="section-subtitle mx-auto">
              These principles guide everything we do — from client interactions to solution design.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-card fade-in-up">
              <div className="value-icon">💡</div>
              <h4>Innovation</h4>
              <p>We constantly explore new technologies and approaches to stay ahead of industry trends.</p>
            </div>
            <div className="value-card fade-in-up">
              <div className="value-icon">🔒</div>
              <h4>Transparency</h4>
              <p>Open communication and honest reporting are the foundation of our client relationships.</p>
            </div>
            <div className="value-card fade-in-up">
              <div className="value-icon">🏆</div>
              <h4>Excellence</h4>
              <p>We set high standards for every deliverable and never compromise on quality.</p>
            </div>
            <div className="value-card fade-in-up">
              <div className="value-icon">🤝</div>
              <h4>Collaboration</h4>
              <p>Your success is our success. We work together as true partners to achieve goals.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
