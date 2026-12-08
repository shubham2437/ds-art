export default function About() {
  return (
    <section className="slide" id="about" style={{background: "var(--soft)"}}>
      <div className="wrap about">
        <div className="reveal">
          <span className="eyebrow">About DsArt</span>
          <h2>A focused team for businesses that want to grow</h2>
          <p className="lead" style={{marginTop: "18px"}}>DsArt is an IT services and digital agency based in Satna, Madhya Pradesh. We work with small and medium businesses and entrepreneurs who need reliable digital support without the cost of a large agency.</p>
          <ul className="about-points">
            <li><div className="icon"><svg><use href="#i-target"/></svg></div><div><b>Dedicated account manager</b><span>One point of contact who knows your business.</span></div></li>
            <li><div className="icon"><svg><use href="#i-chart"/></svg></div><div><b>Transparent pricing</b><span>Clear monthly plans with no hidden fees.</span></div></li>
            <li><div className="icon"><svg><use href="#i-code"/></svg></div><div><b>In-house development</b><span>Our own team builds, hosts and supports your products.</span></div></li>
            <li><div className="icon"><svg><use href="#i-chat"/></svg></div><div><b>Customer support</b><span>We respond quickly and keep you informed at every step.</span></div></li>
          </ul>
        </div>
        <div className="panel reveal" style={{"--d": ".15s"}}>
          <h3>Channels we manage</h3>
          <p>Your audience, reached on the platforms where they already are.</p>
          <div className="channel"><span className="ch-ico"><svg><use href="#i-social"/></svg></span>Facebook <small>Pages &amp; ads</small></div>
          <div className="channel"><span className="ch-ico"><svg><use href="#i-ad"/></svg></span>Instagram <small>Posts &amp; reels</small></div>
          <div className="channel"><span className="ch-ico"><svg><use href="#i-pin"/></svg></span>Google Business <small>Local listing</small></div>
          <div className="channel"><span className="ch-ico"><svg><use href="#i-globe"/></svg></span>Pinterest <small>Pins &amp; boards</small></div>
          <div className="channel"><span className="ch-ico"><svg><use href="#i-send"/></svg></span>SMS &amp; WhatsApp <small>Client updates</small></div>
        </div>
      </div>
    </section>
  );
}
