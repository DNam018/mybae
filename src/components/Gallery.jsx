import { useState } from 'react';
import './Gallery.css';
import photo1 from '../../memories/da-lat.jpg';
import photo2 from '../../memories/da-lat-2.jpg';
import photo3 from '../../memories/di-an-cuoi.jpg';
import photo4 from '../../memories/canh-dong-dieu.jpg';
import photo5 from '../../memories/an-cuoi-2.jpg';
import photo6 from '../../memories/om-du-z.jpg';
import photo7 from '../../memories/pho-to-boot.jpg';
import photo8 from '../../memories/vung-tau.jpg';
import photo9 from '../../memories/vinh-hy.jpg';
import photo10 from '../../memories/vinh-hy-2.jpg';
import photo11 from '../../memories/sinh-nhat-kem.jpg';
import photo12 from '../../memories/chup-anh.jpg';
import photo13 from '../../memories/di-an-do-han.jpg';

export function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const images = [
    { id: 12, title: 'chụp choẹt', src: photo12, description: 'tấm này đi cf chụp hình nhìn tự nhiên mà đẹp ghê' },
    { id: 1, title: 'đà lạt', src: photo1, description: '2 đứa đi ún sữa hạt nè với có mua bánh ăn nữa. lạnh lạnh ra chợ đà lạt ăn là hết bài lun ^_^' },
    { id: 2, title: 'đà lạt', src: photo2, description: 'đi cf mèo đồ. định mai mối cho kem 1 em gái ở đà lạt mà quên mất kem bị hái cà rùi :)' },
    { id: 3, title: 'đi ăn cưới', src: photo3, description: 'đi ăn cưới mà đẹp cỡ cô dâu chú rể lun mà :3' },
    { id: 5, title: 'đi ăn cưới nữa', src: photo5, description: 'bữa này mà em cầm thêm bó hoa anh mặc vest chắc người ta nhầm cô dâu chú rể thiệt :))' },
    { id: 4, title: 'cánh đồng diều', src: photo4, description: 'nơi này nhìu kỉ niệm quá nhỉ. anh thích ra chỗ này ngồi hóng gió nói chuyện nè. mà hôm đó nắng lên em chụp hình xinh quá chời quá đất.' },
    { id: 6, title: 'vĩnh hy', src: photo6, description: 'mê người ta dữ quá nên ôm dữ he' },
    { id: 7, title: 'phô tô bút', src: photo7, description: 'đi chụp ảnh cáo thỏ đồ đó. cũng đẹp mà hôm đó hình như không chuẩn bị nên mặc đồ nhìn phèn ghê' },
    { id: 9, title: 'vĩnh hy', src: photo9, description: 'chụp kiểu này nhìn đẹp ha, chắc phải sắm cái máy ảnh để chụp cho 2 đứa quá em nhỉ' },
    { id: 10, title: 'vĩnh hy', src: photo10, description: 'tấm này đi cf ở đâu anh quên mất rồi ta...' },
    { id: 8, title: 'vũng tàu', src: photo8, description: 'tấm này nó tình, nó điện ảnh, nó xinh, nó đẹp, nó nghệ => nói chung là mêeeeeeeeeee' },
    { id: 13, title: 'đi ăn đồ hàn', src: photo13, description: 'hôm đó makeup bánh bèo đồ, mái đồ :3' }
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="section-title">Our memories</h2>
        
        <div className="gallery-carousel">
          <button className="carousel-btn carousel-btn-prev" onClick={prev}>‹</button>
          
          <div className="carousel-viewport">
            <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {images.map((image) => (
                <div key={image.id} className="carousel-slide" onClick={() => setSelectedPhoto(image)}>
                  <img src={image.src} alt={image.title} />
                  <div className="slide-overlay">
                    <p className="slide-title">{image.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="carousel-btn carousel-btn-next" onClick={next}>›</button>
        </div>
      </div>

      {selectedPhoto && (
        <div className="modal-overlay" onClick={() => setSelectedPhoto(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPhoto(null)}>×</button>
            <div className="modal-body">
              <img style={{ "object-fit": "contain !important", "borderRadius": "var(--border-radius)" }} src={selectedPhoto.src} alt={selectedPhoto.title} className="modal-image" />
              <div className="modal-text">
                <h3>{selectedPhoto.title}</h3>
                <p>{selectedPhoto.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
