import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Header with navigation */}
      <header className={styles.header}>
        <div className={styles.logo}>MyWebsite</div>
        <nav className={styles.nav}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Main content area */}
      <main className={styles.main}>
        {/* Hero section */}
        <section className={styles.hero}>
          <h1>Welcome to Our Website</h1>
          <p>Building amazing web experiences, one page at a time</p>
          <button className={styles.ctaButton}>Get Started</button>
        </section>

        {/* Features section */}
        <section className={styles.features}>
          <h2>Our Services</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <h3>Web Design</h3>
              <p>Beautiful and responsive designs that work on all devices</p>
            </div>
            <div className={styles.featureCard}>
              <h3>Development</h3>
              <p>Clean, maintainable code built with modern technologies</p>
            </div>
            <div className={styles.featureCard}>
              <h3>Support</h3>
              <p>Ongoing maintenance and support for your website</p>
            </div>
          </div>
        </section>

        {/* About section */}
        <section className={styles.about}>
          <h2>About Us</h2>
          <p>
            We are passionate about creating exceptional web experiences. 
            Our team combines creativity with technical expertise to deliver 
            solutions that exceed expectations.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; 2025 MyWebsite. All rights reserved.</p>
        <div className={styles.footerLinks}>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}
