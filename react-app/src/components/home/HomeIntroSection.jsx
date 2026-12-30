export default function HomeIntroSection() {
  return (
    <section className="home-intro-section" aria-labelledby="home-intro-heading">
      <div className="container home-intro-grid">
        <div className="home-intro-copy">
          <div className="hero-badge">
            <span className="badge-bars" aria-hidden="true">
              <i className="b-ochre"></i>
              <i className="b-moss"></i>
              <i className="b-white"></i>
            </span>
            <span>Modular Spaces. Industrial Solutions. Endless Possibilities.</span>
          </div>
          <h2 id="home-intro-heading">
            Practical Modular Spaces &amp; Custom Industrial Fabrication
          </h2>
          <p>
            <strong>RelyPods</strong> is a dedicated expansion brand under <strong>RelyPearl</strong>, building on the container sales and branding roots of <strong>RelyStudio</strong>. We deliver shipping containers, reefer units, specialised freight containers, capsule homes, I-capsules, and custom steel structures built for durability and fast deployment.
          </p>
        </div>

        <div className="home-intro-vm" aria-label="Vision and Mission">
          <div className="home-intro-vm-label">Vision &amp; Mission</div>
          <article className="pillar-block pillar-vision">
            <h3>Vision</h3>
            <p>
              Lead in modular construction and industrial fabrication with innovative, cost-effective spaces.
            </p>
          </article>
          <article className="pillar-block pillar-mission">
            <h3>Mission</h3>
            <p>
              Deliver reliable, quality-driven container and steel solutions tailored to your exact project needs.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
