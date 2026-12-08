export default function Journey() {
  return (
    <section className="flow slide" id="flow">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">The full journey</span>
          <h2>From your client's brief to your customer's purchase</h2>
          <p className="lead">Here is how we turn your goals into posts, people and sales. Every step is planned, published and reported back to you.</p>
        </div>

        <div className="flow-wrap reveal" id="flowWrap">
          <div className="flow-card">

        
            <svg className="flow-desk" viewBox="0 0 1200 320" role="img" aria-label="Client shares goals, DsArt plans and creates posts, Instagram publishes them, people see and engage, and customers buy. Monthly results are reported back to the client.">
              <defs>
                <linearGradient id="fGrad" gradientUnits="userSpaceOnUse" x1="100" y1="0" x2="1100" y2="0">
                  <stop offset="0" stopColor="#0f766e"/><stop offset=".5" stopColor="#0f766e"/><stop offset="1" stopColor="#0f766e"/>
                </linearGradient>
                <marker id="fArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0 0L10 5L0 10z" fill="#94a3b8"/>
                </marker>
                <filter id="fGlow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <filter id="nodeShadow" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f172a" floodOpacity=".12"/>
                </filter>
              </defs>

          
              <path className="return-line" d="M1100 136 C1100 26 100 26 100 136" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 8" markerEnd="url(#fArrow)"/>
              <text x="600" y="30" textAnchor="middle" className="flow-tag">Monthly results reported back to the client</text>

          
              <path d="M100 180 H1100" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round"/>
              <path id="flowLineD" className="flow-line" d="M100 180 H1100" fill="none" stroke="url(#fGrad)" strokeWidth="4" strokeLinecap="round"/>

          
              <g className="node" style={{"--i": "0", "--d": "0s", "--c": "#0f766e"}}>
                <circle className="halo" cx="100" cy="180" r="56"/>
                <circle className="ring" cx="100" cy="180" r="40" fill="none" strokeWidth="2"/>
                <circle className="main" cx="100" cy="180" r="40" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadow)"/>
                <use href="#i-mail" x="82" y="162" width="36" height="36"/>
                <text x="100" y="262" textAnchor="middle" className="flow-title">Client</text>
                <text x="100" y="286" textAnchor="middle" className="flow-sub">Shares goals &amp; brand</text>
              </g>
              <g className="node" style={{"--i": "1", "--d": "1.1s", "--c": "#0f766e"}}>
                <circle className="halo" cx="300" cy="180" r="56"/>
                <circle className="ring" cx="300" cy="180" r="40" fill="none" strokeWidth="2"/>
                <circle className="main" cx="300" cy="180" r="40" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadow)"/>
                <use href="#i-calendar" x="282" y="162" width="36" height="36"/>
                <text x="300" y="262" textAnchor="middle" className="flow-title">DsArt agency</text>
                <text x="300" y="286" textAnchor="middle" className="flow-sub">Plans, designs &amp; schedules</text>
              </g>
              <g className="node" style={{"--i": "2", "--d": "2.2s", "--c": "#0f766e"}}>
                <circle className="halo" cx="500" cy="180" r="56"/>
                <circle className="ring" cx="500" cy="180" r="40" fill="none" strokeWidth="2"/>
                <circle className="main" cx="500" cy="180" r="40" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadow)"/>
                <use href="#i-ad" x="482" y="162" width="36" height="36"/>
                <text x="500" y="262" textAnchor="middle" className="flow-title">Instagram</text>
                <text x="500" y="286" textAnchor="middle" className="flow-sub">Posts go live on schedule</text>
              </g>
              <g className="node" style={{"--i": "3", "--d": "3.3s", "--c": "#0f766e"}}>
                <circle className="halo" cx="700" cy="180" r="56"/>
                <circle className="ring" cx="700" cy="180" r="40" fill="none" strokeWidth="2"/>
                <circle className="main" cx="700" cy="180" r="40" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadow)"/>
                <use href="#i-globe" x="682" y="162" width="36" height="36"/>
                <text x="700" y="262" textAnchor="middle" className="flow-title">People see you</text>
                <text x="700" y="286" textAnchor="middle" className="flow-sub">Reach grows with every post</text>
              </g>
              <g className="node" style={{"--i": "4", "--d": "4.4s", "--c": "#0f766e"}}>
                <circle className="halo" cx="900" cy="180" r="56"/>
                <circle className="ring" cx="900" cy="180" r="40" fill="none" strokeWidth="2"/>
                <circle className="main" cx="900" cy="180" r="40" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadow)"/>
                <use href="#i-chat" x="882" y="162" width="36" height="36"/>
                <text x="900" y="262" textAnchor="middle" className="flow-title">They engage</text>
                <text x="900" y="286" textAnchor="middle" className="flow-sub">Likes, comments &amp; DMs</text>
              </g>
              <g className="node done" style={{"--i": "5", "--d": "5.5s", "--c": "#0f766e"}}>
                <circle className="halo" cx="1100" cy="180" r="56"/>
                <circle className="ring" cx="1100" cy="180" r="40" fill="none" strokeWidth="2"/>
                <circle className="main" cx="1100" cy="180" r="40" strokeWidth="2.5" filter="url(#nodeShadow)"/>
                <use href="#i-check" x="1082" y="162" width="36" height="36"/>
                <text x="1100" y="262" textAnchor="middle" className="flow-title">They buy</text>
                <text x="1100" y="286" textAnchor="middle" className="flow-sub">Enquiries &amp; sales</text>
              </g>

          
              <circle r="8" fill="#0f766e" filter="url(#fGlow)">
                <animateMotion dur="7s" repeatCount="indefinite"><mpath href="#flowLineD"/></animateMotion>
              </circle>
              <circle r="8" fill="#0f766e" filter="url(#fGlow)">
                <animateMotion dur="7s" begin="3.5s" repeatCount="indefinite"><mpath href="#flowLineD"/></animateMotion>
              </circle>
              <circle r="6" fill="#0f766e" filter="url(#fGlow)">
                <animateMotion dur="10s" begin="2s" repeatCount="indefinite"><mpath href="#returnPathD"/></animateMotion>
              </circle>
              <path id="returnPathD" d="M1100 136 C1100 26 100 26 100 136" fill="none" stroke="none"/>
            </svg>

        
            <svg className="flow-mob" viewBox="0 0 400 800" role="img" aria-label="The same journey top to bottom: client, agency, Instagram, people see you, they engage, they buy.">
              <defs>
                <linearGradient id="fGradV" gradientUnits="userSpaceOnUse" x1="0" y1="90" x2="0" y2="740">
                  <stop offset="0" stopColor="#0f766e"/><stop offset=".5" stopColor="#0f766e"/><stop offset="1" stopColor="#0f766e"/>
                </linearGradient>
                <marker id="fArrowV" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0 0L10 5L0 10z" fill="#94a3b8"/>
                </marker>
                <filter id="fGlowV" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <filter id="nodeShadowV" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0f172a" floodOpacity=".12"/>
                </filter>
              </defs>

              <text x="110" y="28" className="flow-tag">Monthly results reported back to the client</text>
              <path className="return-line" d="M110 740 C30 740 30 90 110 90" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 8" markerEnd="url(#fArrowV)"/>

              <path d="M110 90 V740" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round"/>
              <path id="flowLineV" className="flow-line" d="M110 90 V740" fill="none" stroke="url(#fGradV)" strokeWidth="4" strokeLinecap="round"/>

              <g className="node" style={{"--i": "0", "--d": "0s", "--c": "#0f766e"}}>
                <circle className="halo" cx="110" cy="90" r="46"/>
                <circle className="ring" cx="110" cy="90" r="34" fill="none" strokeWidth="2"/>
                <circle className="main" cx="110" cy="90" r="34" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadowV)"/>
                <use href="#i-mail" x="95" y="75" width="30" height="30"/>
                <text x="170" y="86" className="flow-title">Client</text>
                <text x="170" y="110" className="flow-sub">Shares goals &amp; brand</text>
              </g>
              <g className="node" style={{"--i": "1", "--d": "1.1s", "--c": "#0f766e"}}>
                <circle className="halo" cx="110" cy="220" r="46"/>
                <circle className="ring" cx="110" cy="220" r="34" fill="none" strokeWidth="2"/>
                <circle className="main" cx="110" cy="220" r="34" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadowV)"/>
                <use href="#i-calendar" x="95" y="205" width="30" height="30"/>
                <text x="170" y="216" className="flow-title">DsArt agency</text>
                <text x="170" y="240" className="flow-sub">Plans, designs &amp; schedules</text>
              </g>
              <g className="node" style={{"--i": "2", "--d": "2.2s", "--c": "#0f766e"}}>
                <circle className="halo" cx="110" cy="350" r="46"/>
                <circle className="ring" cx="110" cy="350" r="34" fill="none" strokeWidth="2"/>
                <circle className="main" cx="110" cy="350" r="34" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadowV)"/>
                <use href="#i-ad" x="95" y="335" width="30" height="30"/>
                <text x="170" y="346" className="flow-title">Instagram</text>
                <text x="170" y="370" className="flow-sub">Posts go live on schedule</text>
              </g>
              <g className="node" style={{"--i": "3", "--d": "3.3s", "--c": "#0f766e"}}>
                <circle className="halo" cx="110" cy="480" r="46"/>
                <circle className="ring" cx="110" cy="480" r="34" fill="none" strokeWidth="2"/>
                <circle className="main" cx="110" cy="480" r="34" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadowV)"/>
                <use href="#i-globe" x="95" y="465" width="30" height="30"/>
                <text x="170" y="476" className="flow-title">People see you</text>
                <text x="170" y="500" className="flow-sub">Reach grows with every post</text>
              </g>
              <g className="node" style={{"--i": "4", "--d": "4.4s", "--c": "#0f766e"}}>
                <circle className="halo" cx="110" cy="610" r="46"/>
                <circle className="ring" cx="110" cy="610" r="34" fill="none" strokeWidth="2"/>
                <circle className="main" cx="110" cy="610" r="34" fill="#fff" strokeWidth="2.5" filter="url(#nodeShadowV)"/>
                <use href="#i-chat" x="95" y="595" width="30" height="30"/>
                <text x="170" y="606" className="flow-title">They engage</text>
                <text x="170" y="630" className="flow-sub">Likes, comments &amp; DMs</text>
              </g>
              <g className="node done" style={{"--i": "5", "--d": "5.5s", "--c": "#0f766e"}}>
                <circle className="halo" cx="110" cy="740" r="46"/>
                <circle className="ring" cx="110" cy="740" r="34" fill="none" strokeWidth="2"/>
                <circle className="main" cx="110" cy="740" r="34" strokeWidth="2.5" filter="url(#nodeShadowV)"/>
                <use href="#i-check" x="95" y="725" width="30" height="30"/>
                <text x="170" y="736" className="flow-title">They buy</text>
                <text x="170" y="760" className="flow-sub">Enquiries &amp; sales</text>
              </g>

              <circle r="7" fill="#0f766e" filter="url(#fGlowV)">
                <animateMotion dur="8s" repeatCount="indefinite"><mpath href="#flowLineV"/></animateMotion>
              </circle>
              <circle r="7" fill="#0f766e" filter="url(#fGlowV)">
                <animateMotion dur="8s" begin="4s" repeatCount="indefinite"><mpath href="#flowLineV"/></animateMotion>
              </circle>
              <circle r="5" fill="#0f766e" filter="url(#fGlowV)">
                <animateMotion dur="11s" begin="2.5s" repeatCount="indefinite"><mpath href="#returnPathV"/></animateMotion>
              </circle>
              <path id="returnPathV" d="M110 740 C30 740 30 90 110 90" fill="none" stroke="none"/>
            </svg>
            <div className="flow-rail" aria-label="The journey, step by step">
              <div className="fr-card"><span className="fr-n">01</span><div className="fr-ico" style={{"--c": "#0f766e"}}><svg><use href="#i-mail"/></svg></div><h4>Client</h4><p>Shares goals &amp; brand</p></div>
              <div className="fr-card"><span className="fr-n">02</span><div className="fr-ico" style={{"--c": "#0f766e"}}><svg><use href="#i-calendar"/></svg></div><h4>DsArt agency</h4><p>Plans, designs &amp; schedules</p></div>
              <div className="fr-card"><span className="fr-n">03</span><div className="fr-ico" style={{"--c": "#0f766e"}}><svg><use href="#i-ad"/></svg></div><h4>Instagram</h4><p>Posts go live on schedule</p></div>
              <div className="fr-card"><span className="fr-n">04</span><div className="fr-ico" style={{"--c": "#0f766e"}}><svg><use href="#i-globe"/></svg></div><h4>People see you</h4><p>Reach grows with every post</p></div>
              <div className="fr-card"><span className="fr-n">05</span><div className="fr-ico" style={{"--c": "#0f766e"}}><svg><use href="#i-chat"/></svg></div><h4>They engage</h4><p>Likes, comments &amp; DMs</p></div>
              <div className="fr-card"><span className="fr-n">06</span><div className="fr-ico" style={{"--c": "#0f766e"}}><svg><use href="#i-check"/></svg></div><h4>They buy</h4><p>Enquiries &amp; sales</p></div>
            </div>
          </div>
        </div>

        <p className="flow-note reveal">Results vary by business, industry and budget. We agree on targets with you before we start.</p>
      </div>
    </section>
  );
}
