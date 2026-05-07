import { useState } from 'react';
import './Letter.css';

export function Letter() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <section className="letter" id="letter">
      <div className="container">
        <h2 className="section-title">A Letter for You</h2>
        <div className="letter-container">
          <div className="letter-envelope" onClick={openModal}>
            <div className="letter-placeholder">
              <div className="letter-icon">💌</div>
              <p>Click to read</p>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="letter-content">
              <div style={{ "display": "flex", "alignItems": "center", "gap": "0.5rem" }}>
                <h3 style={{ "height": "24px", "paddingTop": "0.5rem" }}>Dear my bae </h3>
                <img style={{ "width": "24px", "height": "24px" }} src="/images/heart.png" alt="Heart" />
              </div>
              <p>
                He he, chúc mừng sinh nhật cục dzàng của anh nha. Trong lúc ngồi học và tìm hiểu mấy con AI, anh đã nảy ra ý tưởng làm cái app này để tặng em. 
                Mong là em sẽ thích nó, dù anh làm kiểu đơn giản và trong thời gian ngắn nên chưa được hoàn thiện lắm. 
                Do anh muốn làm ra một món quà đặc biệt cho em, vì em xứng đáng được nhận những điều tốt đẹp nhất.
              </p>
              <p>
                Qua tuổi mới, anh mong em sẽ luôn luôn xinh đẹp, luôn luôn yêu đời, luôn luôn vui vẻ, luôn luôn hạnh phúc.
                Anh mong em sẽ luôn nhìn mọi điều 1 cách tích cực, và anh hy vọng em sẽ đạt được những ước mơ và mục tiêu mà em muốn, và luôn luôn nhớ là có anh bên cạnh để hỗ trợ và cổ vũ em.
              </p>
              <p>
                Cảm ơn em đã luôn bên cạnh anh, ủng hộ anh và yêu thương anh. Em là người quan trọng trong cuộc đời anh, và anh rất may mắn khi có em là người đồng hành cùng anh.
                Phía bên dưới là một vài kỷ niệm của anh với em, anh hy vọng 2 đứa sẽ có thêm thật nhiều những kỉ niệm đẹp nữa trong tương lai bởi vì anh với em còn nhiều điểm muốn đi đến cùng nhau mà đúng hong :3.
              </p>
              <p>
                Anh và kem yêu em rất nhiều, 
                và sẽ luôn yêu em như thế.
              </p>
              <p>Nam Duong, Meoww meoww</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}