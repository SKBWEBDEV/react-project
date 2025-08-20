

import picture from "../../assets/banner.png";
import "./Banner.css"

const Banner = () => {
  return(
    <div>
      <section id="banner">
  <div className="container">
    <div className="row">
      <div className="col-lg-6">
        <div className="banner-left">
          <h1>Building stellar websites for early startups</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
          <div className="button-one">
            <button><a href="">View our work</a></button>
          <h6>View Pricing <span><i className="fa-solid fa-arrow-right"></i></span></h6>
          </div>
        </div>
      </div>
      <div className="col-lg-6">
        <div className="banner-right">
          <img src={picture} alt=""/>
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Banner