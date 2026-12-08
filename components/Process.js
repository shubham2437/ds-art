export default function Process() {
  return (
    <section className="process slide" id="process">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">How it works</span>
          <h2>A simple, transparent process</h2>
          <p className="lead">You stay in control of your brand. We handle the execution from start to finish.</p>
        </div>
        <div className="steps" id="steps">
          <div className="progress" aria-hidden="true"></div>
          <div className="step reveal">
            <div className="step-node">1</div>
            <h3>Discovery call</h3>
            <p>We learn about your business, your audience, your goals and the channels you use today.</p>
          </div>
          <div className="step reveal" style={{"--d": ".15s"}}>
            <div className="step-node">2</div>
            <h3>Plan &amp; approve</h3>
            <p>You receive a content and messaging plan. Nothing goes live until you approve it.</p>
          </div>
          <div className="step reveal" style={{"--d": ".3s"}}>
            <div className="step-node">3</div>
            <h3>Publish &amp; message</h3>
            <p>Posts go out on schedule, and client messages are sent on time through text and WhatsApp.</p>
          </div>
          <div className="step reveal" style={{"--d": ".45s"}}>
            <div className="step-node">4</div>
            <h3>Report &amp; improve</h3>
            <p>Monthly reports show results, and we adjust the plan based on what performs best.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
