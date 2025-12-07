import react from "react";
import swiggy from "../images/swiggy.webp"
import zomato from "../images/zomato.webp"
import kfc from "../images/kfc_png.webp"

const Hero =()=>{
  return <div className="hero">
    <div className="left">
      <h1>TASTE THE BEST KFC CHICKEN.</h1>
      <p>KFC was founded by Colonel Harland Sanders (1890–1980), an entrepreneur who began selling fried chicken from his roadside restaurant in Corbin, Kentucky, during the Great Depression. Sanders identified the potential of the restaurant-franchising concept, and the first "Kentucky Fried Chicken" franchise opened in South Salt Lake, Utah, in 1952. </p>
      <button className="btn1">order now</button>
      <button className="btn2">KFC chicken</button>
      <p id="para">also avalable on</p>

      <img src={swiggy} alt="swiggy" />
      <img src={zomato} alt="zomato" />
      
    </div>
  <div className="right">
    <img src={kfc} alt="kfc" />
  </div>
  </div>;
};

export default Hero;