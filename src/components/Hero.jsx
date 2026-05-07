import './Hero.css';

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="banner-img">
            <img style={{ "object-fit": "cover", "width": "100%", "height": "100%" }} src="../../images/08aad5e5-7962-46f6-bd86-828ab04c49a6.jpg" alt="" />
        </div>
      </div>
    </section>
  );
}
