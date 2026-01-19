import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import Toast from "./Toast";
import { createProductSlug } from "../utils/productSlug";

// Custom Arrow Components
const PrevArrow = (props) => {
  const { className, onClick } = props;
  return (
    <button 
      className={`${className} hero-arrow hero-arrow-left`}
      onClick={onClick}
      aria-label="Previous slide"
    >
      <FaArrowLeft />
    </button>
  );
};

const NextArrow = (props) => {
  const { className, onClick } = props;
  return (
    <button 
      className={`${className} hero-arrow hero-arrow-right`}
      onClick={onClick}
      aria-label="Next slide"
    >
      <FaArrowRight />
    </button>
  );
};

const Carousel = ({ products }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [toast, setToast] = useState(null);
  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  return (
    <Slider {...settings} className="circle-hero-slider">
      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      {products.map((item) => (
        <div key={item.id}>
          <section className="circle-hero">
            {/* LEFT CONTENT */}
            <div className="circle-hero-left">
              <span className="badge">New Arrival</span>
              <h1 className="title">{item.title}</h1>
              <p className="desc">
                Premium quality product designed for modern lifestyle.
              </p>
              <h3 className="price">${item.price}</h3>
              <div className="flex gap-3 items-center">
                <Link 
                  to={`/product/${createProductSlug(item.title)}`}
                  className="cta"
                >
                  Shop Now
                </Link>
                <button
                  onClick={() => {
                    const productExists = cartItems.find(
                      (item) => item.id === item.id
                    );

                    if (productExists) {
                      setToast({
                        message: "Already added to cart",
                        type: "warning",
                      });
                    } else {
                      dispatch(addToCart({
                        id: item.id,
                        title: item.title,
                        price: item.price,
                        image: item.image,
                        quantity: 1,
                      }));
                      setToast({
                        message: "Added to cart",
                        type: "success",
                      });
                    }
                  }}
                  className="cta bg-red-600 hover:bg-red-700"
                >
                  Add Cart
                </button>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="circle-hero-right">
              <div className="image-circle">
                <img src={item.image} alt={item.title} />
              </div>
            </div>
          </section>
        </div>
      ))}
    </Slider>
  );
};

export default Carousel;
