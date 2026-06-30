import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const programs = [
  { num: '01', title: 'Beginners Training', description: 'Foundation sessions designed for confidence, safety, and correct stroke development.', highlight: 'Water acclimation & stroke basics' },
  { num: '02', title: 'Intermediate Training', description: 'Structured sessions that improve endurance, pace control, and technical consistency.', highlight: 'Technique drills & strength building' },
  { num: '03', title: 'Advanced Training', description: 'High-performance training for motivated swimmers seeking speed, power, and precision.', highlight: 'Race prep & advanced skill refinement' },
  { num: '04', title: 'Competitive Swimming', description: 'Coaching for athletes preparing for club meets and regional competitions.', highlight: 'Starts, turns, and race strategy' },
  { num: '05', title: 'Special Kids Training', description: 'Adaptive and supportive sessions for young swimmers with individual attention.', highlight: 'Inclusive coaching & confidence growth' },
  { num: '06', title: 'Masters Swimming', description: 'Programming for adult swimmers seeking fitness, flexibility, and competitive spirit.', highlight: 'Technique upgrades and endurance' },
  { num: '07', title: 'Personal Coaching', description: 'One-on-one mentorship from our most experienced coaches to accelerate progress.', highlight: 'Tailored plans and performance review' },
];

const coaches = [
  { photo: '/coach1.jpg', name: 'Sujith Krishna', title: 'National Swimmer & Lead Coach', experience: 'Specializes in Beginners Training and Intermediate Training', specialties: ['Beginners', 'Intermediate'] },
  { photo: '/coach2.jpg', name: 'Sathu Chidambaram', title: 'National Intermediate Swimming Coach', experience: 'Specializes in Intermediate Training, Endurance Building, and Technique Refinement', specialties: ['Intermediate', 'Endurance', 'Technique'] },
  { photo: '/coach3.jpg', name: 'Jebisha Rebi', title: 'National Swimmer & Special Kids Trainer', experience: 'Specializes in Special Kids Training, Advanced Techniques, and Adaptive Swimming', specialties: ['Special Kids', 'Advanced', 'Adaptive'] },
  { photo: '/coach4.jpg', name: 'Kaushik Victo', title: 'National Swimmer & Advanced Trainer', experience: 'Specializes in Advanced Training, Performance Techniques, and Competition Preparation', specialties: ['Advanced', 'Performance', 'Competition'] },
  { photo: '/coach5.jpg', name: 'Saraba Moorthy', title: 'Masters National Swimmer', experience: 'Specializes in Special Kids Training, Masters Swimming, and Advanced Techniques', specialties: ['Special Kids', 'Masters', 'Advanced'] },
];

const facilities = [
  { icon: '🏊', title: 'Premium Pool Facilities', description: 'Heated lanes, timed training equipment, and a performance-first aquatic environment.' },
  { icon: '🛟', title: 'Safety Standards', description: 'Advanced supervision, water safety protocols, and certified coaching support.' },
  { icon: '⚙️', title: 'Training Environment', description: 'Dedicated spaces for drills, recovery, and expert technique feedback.' },
  { icon: '📈', title: 'Equipment Showcase', description: 'Performance monitoring tools, stroke analysis, and condition-focused gear.' },
];

const stats = [
  { value: '5+', label: 'Elite Coaches' },
  { value: '7', label: 'Program Tracks' },
  { value: '4', label: 'Facility Zones' },
  { value: '100%', label: 'Focused Development' },
];

const aboutCards = [
  { icon: '🎯', title: 'Our Mission', text: 'We empower swimmers with precision coaching, safety-first training, and a supportive culture for every level of ability.' },
  { icon: '🏆', title: 'Our Vision', text: 'To be the trusted destination for swimming development across youth, masters, and competitive communities nationwide.' },
  { icon: '⭐', title: 'Why Choose Us', text: 'Modern facilities, certified coaches, and tailored training ensure every swimmer progresses safely and precisely.' },
];

function App() {

  return (
    <div className="app-shell">
      {/* Background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <Navbar />

      <main>
        {/* ===== HERO ===== */}
        <section id="home" className="hero-section">
          <div className="hero-bg" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot" />
              Premium Aquatic Academy — Chennai
            </div>
            <h1 className="hero-title">
              Individual Medley<br />
              <span>Swimming Academy</span>
            </h1>
            <p className="hero-sub">
              Learn · Train · Compete with elite coaching, world-class facilities, and a proven track record of developing champion swimmers.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href="#contact">
                🚀 Join Now
              </a>
              <a className="btn-ghost" href="#programs">
                Explore Programs →
              </a>
            </div>
            <div className="hero-stats">
              {stats.map((s) => (
                <div key={s.label} className="hero-stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ABOUT ===== */}
        <section id="about" className="about-section">
          <div className="section">
            <div className="section-header">
              <span className="section-tag">About Us</span>
              <h2>Where ambition meets<br />aquatic excellence.</h2>
              <p>Individual Medley Swimming Academy combines sports science, experienced coaching, and premium training venues to support every swimmer's journey.</p>
              <div className="divider" />
            </div>
            <div className="about-grid">
              {aboutCards.map((c) => (
                <div key={c.title} className="about-card">
                  <div className="about-icon">{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROGRAMS ===== */}
        <section id="programs" className="programs-section">
          <div className="section">
            <div className="section-header">
              <span className="section-tag">Programs</span>
              <h2>Training paths for<br />every swimmer.</h2>
              <p>From first-time swimmers to national-level competitors — we have a structured program for your exact goal.</p>
              <div className="divider" />
            </div>
            <div className="program-grid">
              {programs.map((p) => (
                <article key={p.title} className="program-card">
                  <div className="program-num">{p.num}</div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <span className="program-tag">✦ {p.highlight}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== COACHES ===== */}
        <section id="coaches">
          <div className="section coaches-section">
            <div className="section-header">
              <span className="section-tag">Coaching Team</span>
              <h2>World-class experts<br />leading every session.</h2>
              <p>Each coach brings national-level competitive experience and a passion for building the next generation of swimmers.</p>
              <div className="divider" />
            </div>
            <div className="coach-grid">
              {coaches.map((coach) => (
                <div key={coach.name} className="coach-card">
                  <div className="coach-img-wrap">
                    <img src={coach.photo} alt={coach.name} />
                    <div className="coach-img-overlay" />
                  </div>
                  <div className="coach-body">
                    <h3>{coach.name}</h3>
                    <p className="coach-title-text">{coach.title}</p>
                    <p className="coach-exp">{coach.experience}</p>
                    <div className="coach-tags">
                      {coach.specialties.map((s) => (
                        <span key={s} className="coach-tag">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FACILITIES ===== */}
        <section id="facilities" className="facilities-section">
          <div className="section">
            <div className="section-header">
              <span className="section-tag">Facilities</span>
              <h2>Designed for performance,<br />recovery, and results.</h2>
              <p>State-of-the-art infrastructure built to meet competitive training standards.</p>
              <div className="divider" />
            </div>
            <div className="facility-grid">
              {facilities.map((f) => (
                <article key={f.title} className="facility-card">
                  <div className="facility-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== STATS ===== */}
        <div className="success-section">
          <div className="section">
            <div className="section-header">
              <span className="section-tag">By the Numbers</span>
              <h2>Meaningful academy milestones.</h2>
              <div className="divider" />
            </div>
            <div className="stats-grid">
              {stats.map((s) => (
                <div key={s.label} className="stat-card">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== TESTIMONIALS ===== */}
        <section id="testimonials">
          <div className="section">
            <div className="section-header">
              <span className="section-tag">Testimonials</span>
              <h2>What our community says.</h2>
              <div className="divider" />
            </div>
            <div className="testimonial-placeholder">
              <p>✦ Authentic student testimonials are being collected. Genuine reviews will appear here soon.</p>
            </div>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section id="contact">
          <div className="section">
            <div className="section-header">
              <span className="section-tag">Contact</span>
              <h2>Ready to start your<br />swim journey?</h2>
              <p>Reach out to schedule a consultation, ask about our programs, or tour the academy.</p>
              <div className="divider" />
            </div>
            <div className="contact-grid">
              <div className="contact-panel">
                <h3>Get in Touch</h3>
                <p className="contact-intro">We'd love to hear from you. Whether you're a beginner or a competitive swimmer, our team is ready to help you reach your goals.</p>
                <div className="contact-details">
                  <div className="contact-item">
                    <div className="contact-item-icon">📍</div>
                    <div>
                      <strong>Address</strong>
                      <p>DaABC Abhinayam Phase I, Sriram Nagar Main Rd,<br />Nolambur, Mogappair West, Chennai</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-item-icon">📞</div>
                    <div>
                      <strong>Phone</strong>
                      <p>+91 86680 62669</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-item-icon">✉️</div>
                    <div>
                      <strong>Email</strong>
                      <p>sujith@individualmedley.com</p>
                    </div>
                  </div>
                </div>
                <a className="btn-whatsapp" href="https://wa.me/8668062669" target="_blank" rel="noreferrer">
                  💬 Chat on WhatsApp
                </a>
              </div>

              <div className="contact-stack">
                <div className="contact-form-wrap">
                  <form className="contact-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Your name" required />
                      </div>
                      <div className="form-group">
                        <label>Phone</label>
                        <input type="tel" placeholder="+91 XXXXX XXXXX" required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" placeholder="you@example.com" required />
                    </div>
                    <div className="form-group">
                      <label>Message</label>
                      <textarea rows="4" placeholder="Tell us about your swimming goals..." required />
                    </div>
                    <a className="btn-primary" href="#contact" style={{ justifyContent: 'center', textAlign: 'center' }}
                      onClick={(e) => e.preventDefault()}>
                      Send Message →
                    </a>
                  </form>
                </div>
                <div className="map-frame">
                  <iframe
                    title="Academy Location"
                    src="https://maps.google.com/maps?q=DaABC%20Abhinayam%20Phase%201,%20Sriram%20Nagar%20Main%20Road,%20Nolambur,%20Mogappair%20West,%20Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
