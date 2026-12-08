export default function Services() {
  return (
    <section className="slide" id="services">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Our services</span>
          <h2>Everything your business needs to stay visible and in touch</h2>
          <p className="lead">One team handles the content your customers see and the messages your clients receive.</p>
        </div>
        <div className="services">
          <article className="service reveal">
            <div className="icon"><svg><use href="#i-social"/></svg></div>
            <h3>Social Media Management</h3>
            <p>We keep your pages active and consistent so your audience always sees fresh, on-brand content.</p>
            <ul>
              <li><svg><use href="#i-check"/></svg>Monthly content calendar</li>
              <li><svg><use href="#i-check"/></svg>Post design and captions</li>
              <li><svg><use href="#i-check"/></svg>Scheduled posting on all channels</li>
              <li><svg><use href="#i-check"/></svg>Comment and message replies</li>
            </ul>
          </article>
          <article className="service reveal" style={{"--d": ".1s"}}>
            <div className="icon"><svg><use href="#i-chat"/></svg></div>
            <h3>Client Messaging &amp; SMS</h3>
            <p>Keep your clients informed with timely, professional messages sent by text and WhatsApp.</p>
            <ul>
              <li><svg><use href="#i-check"/></svg>Bulk SMS and WhatsApp campaigns</li>
              <li><svg><use href="#i-check"/></svg>Appointment and order reminders</li>
              <li><svg><use href="#i-check"/></svg>Offers and festival greetings</li>
              <li><svg><use href="#i-check"/></svg>Message templates and scheduling</li>
            </ul>
          </article>
          <article className="service reveal" style={{"--d": ".2s"}}>
            <div className="icon"><svg><use href="#i-chart"/></svg></div>
            <h3>Reporting &amp; Growth</h3>
            <p>Clear monthly reports on what is working, so every decision is based on your results.</p>
            <ul>
              <li><svg><use href="#i-check"/></svg>Monthly performance report</li>
              <li><svg><use href="#i-check"/></svg>Audience and reach insights</li>
              <li><svg><use href="#i-check"/></svg>Recommendations for next month</li>
              <li><svg><use href="#i-check"/></svg>Campaign review calls</li>
            </ul>
          </article>
          <article className="service reveal">
            <div className="icon"><svg><use href="#i-globe"/></svg></div>
            <h3>Website Development</h3>
            <p>Fast, responsive websites that look professional on every device and load quickly.</p>
            <ul>
              <li><svg><use href="#i-check"/></svg>Business and portfolio websites</li>
              <li><svg><use href="#i-check"/></svg>E-commerce storefronts</li>
              <li><svg><use href="#i-check"/></svg>Hosting and maintenance</li>
              <li><svg><use href="#i-check"/></svg>Search engine (SEO) setup</li>
            </ul>
          </article>
          <article className="service reveal" style={{"--d": ".1s"}}>
            <div className="icon"><svg><use href="#i-app"/></svg></div>
            <h3>Mobile App Development</h3>
            <p>Android and iOS apps for customers, staff or operations, built to be simple to use.</p>
            <ul>
              <li><svg><use href="#i-check"/></svg>Android and iOS apps</li>
              <li><svg><use href="#i-check"/></svg>Customer and staff apps</li>
              <li><svg><use href="#i-check"/></svg>Admin dashboards</li>
              <li><svg><use href="#i-check"/></svg>Ongoing support and updates</li>
            </ul>
          </article>
          <article className="service reveal" style={{"--d": ".2s"}}>
            <div className="icon"><svg><use href="#i-target"/></svg></div>
            <h3>Digital Marketing</h3>
            <p>Targeted campaigns that bring the right customers to your business at a cost that makes sense.</p>
            <ul>
              <li><svg><use href="#i-check"/></svg>Paid campaign setup and management</li>
              <li><svg><use href="#i-check"/></svg>Local search visibility</li>
              <li><svg><use href="#i-check"/></svg>Lead capture forms</li>
              <li><svg><use href="#i-check"/></svg>Campaign tracking</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
