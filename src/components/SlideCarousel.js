import Carousel from "react-bootstrap/Carousel";
import { useNavigate } from "react-router-dom";

function SlideCarousel() {
  const navigate = useNavigate();
  const openProductsPage = () => {
    try {
      navigate("/products");
      console.debug("navigated to product page");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Carousel data-bs-theme="dark">
      <Carousel.Item>
        <img
          className="d-block w-35 h-15 carousel-center-img"
          src="https://t3.ftcdn.net/jpg/03/24/14/88/360_F_324148849_jZw2PUBaeKGZWahhJ6aS4ajBdrdCoZ5N.jpg"
          alt="First slide"
          onClick={openProductsPage}
        />
        <Carousel.Caption>
          <h5>GIFT VOUCHER</h5>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-35 h-15 carousel-center-img"
          src="https://www.shutterstock.com/image-vector/voucher-design-illustration-promotion-coupon-600nw-2551544709.jpg"
          alt="Third slide"
          onClick={openProductsPage}
        />
        <Carousel.Caption>
          <h5>TICKET VOUCHER</h5>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default SlideCarousel;
