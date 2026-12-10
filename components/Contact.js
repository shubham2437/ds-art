
export default function Contact() {
  return (
    <section className="contact contact--light slide" id="contact">
      <div className="wrap contact-grid">
        <div className="reveal">
          <span className="eyebrow">Contact us</span>
          <h2>Let's talk about your business</h2>
          <p className="lead" style={{marginTop: "16px"}}>Tell us what you need and we will reply within one working day with a clear plan and a quote.</p>
          <div className="contact-list">
            <div className="contact-item">
              <div className="icon"><svg><use href="#i-mail"/></svg></div>
              <div><small>Email</small><a href="mailto:info@dsart.in">info@dsart.in</a></div>
            </div>
            <div className="contact-item">
              <div className="icon"><svg><use href="#i-phone"/></svg></div>
              <div><small>Phone</small><a href="tel:+918878871333">+91 88788 71333</a></div>
            </div>
            <div className="contact-item">
              <div className="icon"><svg><use href="#i-chat"/></svg></div>
              <div><small>WhatsApp</small><a href="https://wa.me/918878871333" target="_blank" rel="noopener">Chat with us on WhatsApp</a></div>
            </div>
            <div className="contact-item">
              <div className="icon"><svg><use href="#i-pin"/></svg></div>
              <div><small>Office</small><span className="v">Sarkit House, Satna, Madhya Pradesh 485001</span></div>
            </div>
          </div>
        </div>
        <div className="cta-card reveal" style={{"--d": ".15s"}}>
          <h3>Book a free consultation</h3>
          <p>A 20-minute call to understand your needs. No obligation.</p>
          <div className="cta-buttons">
            <a className="btn btn-primary" href="mailto:info@dsart.in?subject=Consultation%20request">Email us to book <svg><use href="#i-arrow"/></svg></a>
            <a className="btn btn-light" href="https://wa.me/918878871333" target="_blank" rel="noopener">Message on WhatsApp</a>
          </div>
          <p className="hours"><svg><use href="#i-clock"/></svg>Mon–Sat, 10:00 AM – 7:00 PM IST</p>
          <p className="hours" style={{marginTop: "12px"}}><span className="pulse-dot"></span>Accepting new clients this month</p>
        </div>
      </div>
    </section>
  );
}
