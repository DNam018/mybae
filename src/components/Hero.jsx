import './Hero.css';
import bannerImg from '../../memories/banner.jpg';

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="banner-img">
            <img style={{ "object-fit": "cover", "width": "100%", "height": "100%" }} src={bannerImg} alt="" />
        </div>
      </div>
    </section>
  );
}
