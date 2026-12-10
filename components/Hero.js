import CornerGlow from "./CornerGlow";

export default function Hero() {
  return (
    <section className="hero slide" id="top">
      <div className="glow" aria-hidden="true"><span className="blob b1"></span><span className="blob b2"></span><span className="blob b3"></span></div>
      <CornerGlow />
      <div className="wrap hero-grid">
        <div>
          <span className="pill"><b>New</b> Social media, client messaging &amp; web in one team</span>
          <h1>We manage your posts, your messages, and your <span className="grad">client communication.</span></h1>
          <p className="lead">DsArt runs social media for your business: content planning, scheduled posting, and client text and WhatsApp messaging, so you can focus on running the business. We also build the websites and apps your brand needs.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Book a free consultation <svg><use href="#i-arrow"/></svg></a>
            <a href="#services" className="btn btn-ghost">Explore services</a>
          </div>
          <div className="hero-stats">
            <div><strong><svg><use href="#i-social"/></svg>Social media</strong><span>Posts, scheduling &amp; reporting</span></div>
            <div><strong><svg><use href="#i-chat"/></svg>Client messaging</strong><span>Text &amp; WhatsApp updates</span></div>
            <div><strong><svg><use href="#i-code"/></svg>Web &amp; apps</strong><span>Built in-house by our team</span></div>
          </div>
        </div>

        <div className="scene" aria-hidden="true">
          <svg viewBox="0 0 560 460" role="img">
            <defs>
              <linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#14b8a6"/><stop offset="1" stopColor="#0f766e"/>
              </linearGradient>
              <linearGradient id="gCyan" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5eead4"/><stop offset="1" stopColor="#38bdf8"/>
              </linearGradient>
              <linearGradient id="gScreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#17365f"/><stop offset="1" stopColor="#0d2445"/>
              </linearGradient>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>

        
            <g opacity=".5">
              <circle className="orbit" cx="280" cy="230" r="205" fill="none" stroke="rgba(94,234,212,.35)" strokeWidth="1.2" strokeDasharray="4 10"/>
              <circle className="orbit-2" cx="280" cy="230" r="160" fill="none" stroke="rgba(96,165,250,.35)" strokeWidth="1" strokeDasharray="2 8"/>
            </g>
        
            <g className="orbit" style={{transformOrigin: "280px 230px"}}>
              <circle cx="485" cy="230" r="7" fill="url(#gCyan)" filter="url(#glow)"/>
            </g>
            <g className="orbit-2" style={{transformOrigin: "280px 230px"}}>
              <circle cx="120" cy="230" r="5" fill="#5eead4" filter="url(#glow)"/>
            </g>

        
            <g className="float">
              <rect x="170" y="60" width="220" height="360" rx="34" fill="#111827" stroke="url(#gCyan)" strokeWidth="2.5"/>
              <rect x="182" y="74" width="196" height="332" rx="26" fill="url(#gScreen)"/>
              <rect x="250" y="84" width="60" height="8" rx="4" fill="#1e3a66"/>

          
              <g className="post post-1">
                <rect x="196" y="110" width="168" height="96" rx="14" fill="#1e4a85"/>
                <rect x="196" y="110" width="168" height="62" rx="14" fill="url(#gBlue)" opacity=".9"/>
                <circle cx="216" cy="190" r="7" fill="#5eead4"/>
                <rect x="230" y="186" width="92" height="6" rx="3" fill="#8fb3e6"/>
                <rect x="230" y="196" width="60" height="5" rx="2.5" fill="#4f78b3"/>
              </g>
              <g className="post post-2">
                <rect x="196" y="222" width="168" height="78" rx="14" fill="#1e4a85"/>
                <path d="M212 280 l26 -26 l18 16 l14 -12 l26 22 z" fill="#38bdf8" opacity=".85"/>
                <circle cx="326" cy="244" r="8" fill="#fbbf24"/>
              </g>
          
              <g className="post post-3">
                <rect x="196" y="312" width="168" height="66" rx="14" fill="#143a6e"/>
                <polyline className="draw" points="210,364 235,344 258,352 282,330 306,336 344,318" fill="none" stroke="#5eead4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
            </g>

        
            <g className="float-2">
              <g className="bubble b-1">
                <rect x="34" y="110" width="170" height="58" rx="18" fill="#ffffff"/>
                <path d="M70 166 l-8 14 l20 -14 z" fill="#ffffff"/>
                <rect x="52" y="128" width="118" height="7" rx="3.5" fill="#cbd5e1"/>
                <rect x="52" y="142" width="80" height="7" rx="3.5" fill="#e2e8f0"/>
              </g>
            </g>
            <g className="float-3">
              <g className="bubble b-2">
                <rect x="366" y="170" width="170" height="58" rx="18" fill="url(#gBlue)"/>
                <path d="M494 226 l10 14 l-22 -14 z" fill="#3b82f6"/>
                <rect x="386" y="188" width="118" height="7" rx="3.5" fill="#f0fdfa"/>
                <rect x="386" y="202" width="80" height="7" rx="3.5" fill="#99f6e4"/>
              </g>
            </g>
            <g className="float">
              <g className="bubble b-3">
                <rect x="60" y="300" width="150" height="52" rx="18" fill="#ffffff"/>
                <path d="M96 352 l-8 14 l20 -14 z" fill="#ffffff"/>
                <circle cx="92" cy="326" r="10" fill="#0f766e"/>
                <path d="M88 326 l3 3 l5 -6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
                <rect x="110" y="322" width="80" height="7" rx="3.5" fill="#cbd5e1"/>
              </g>
            </g>

        
            <circle cx="430" cy="90" r="6" fill="#14b8a6"/>
            <circle className="pulse" cx="430" cy="90" r="6" fill="none" stroke="#14b8a6" strokeWidth="2"/>
            <circle cx="96" cy="410" r="5" fill="#fbbf24" className="dot"/>
          </svg>
        </div>
      </div>

      <div className="trust" aria-label="Services at a glance">
      <div className="marquee">
        <div className="marquee-track">
          <span><svg><use href="#i-check"/></svg>Content planning</span>
          <span><svg><use href="#i-check"/></svg>Scheduled posting</span>
          <span><svg><use href="#i-check"/></svg>Text &amp; WhatsApp messaging</span>
          <span><svg><use href="#i-check"/></svg>Monthly reporting</span>
          <span><svg><use href="#i-check"/></svg>Dedicated account manager</span>
        </div>
        <div className="marquee-track" aria-hidden="true">
          <span><svg><use href="#i-check"/></svg>Content planning</span>
          <span><svg><use href="#i-check"/></svg>Scheduled posting</span>
          <span><svg><use href="#i-check"/></svg>Text &amp; WhatsApp messaging</span>
          <span><svg><use href="#i-check"/></svg>Monthly reporting</span>
          <span><svg><use href="#i-check"/></svg>Dedicated account manager</span>
        </div>
      </div>
    </div>
    </section>
  );
}
