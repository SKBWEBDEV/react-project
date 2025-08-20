
import Mask from "../../assets/mask.png"


const About = () => {
  return(
    <div>
      <section id="about">
  <div className="container">
    <div className="row">
      <div className="col-lg-4">
        <div className="about-left">
          <h4>What our clients say about us</h4>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
        </div>
      </div>

      <div className="col-lg-8 jenny">
<div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <h3>"The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus."</h3>
      <div className="jenny-two">
      <div>
        <img src={Mask} alt=""/>
      </div>
      <div>
        <h6>Jenny Wilson</h6>
      <p>Vice President</p>
      </div>
    </div>
    </div>

      <div className="carousel-item active">
      <h3>"The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus."</h3>
      <div className="jenny-two">
      <div>
        <img src={Mask} alt=""/>
      </div>
      <div>
        <h6>Jenny Wilson</h6>
      <p>Vice President</p>
      </div>
    </div>
    </div>

      <div className="carousel-item active">
      <h3>"The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus."</h3>
      <div className="jenny-two">
      <div>
        <img src={Mask} alt=""/>
      </div>
      <div>
        <h6>Jenny Wilson</h6>
      <p>Vice President</p>
      </div>
    </div>
    </div>
  </div>




  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>



      </div>
      
    </div>
  </div>
</section>
    </div>
  )
}

export default About