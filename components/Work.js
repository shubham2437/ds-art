import WorkGallery from "./WorkGallery";
import PinterestProfile from "./PinterestProfile";

export default function Work() {
  return (
    <section className="slide" id="work">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Our work</span>
          <h2>Selected projects</h2>
          <p className="lead">A selection of websites and applications we have designed and built. Select any project to view it larger.</p>
        </div>
        <div className="work-split">
          <WorkGallery />
          <PinterestProfile />
        </div>
      </div>
    </section>
  );
}
