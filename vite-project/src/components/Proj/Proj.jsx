
import One from "../../assets/Card.png"
import Two from "../../assets/Card-two.png"
import Three from "../../assets/Card-thre.png"

const Proj = () => {
  return(
    <section id="project">
  <div className="container">
    <div className="view">
      <h2>View our projects</h2>
    </div>
<div className="row">
  <div className="col-lg-8">
    <div className="project-img">
      <img src={One} alt=""/>
      <div className="project-text">
        <h4>Workhub office Webflow Webflow Design</h4>
        <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam </p>
        <h6>View project <span><i className="fa-solid fa-arrow-right"></i></span></h6>
      </div>
    </div>
  </div>

  <div className="col-lg-4">
    <div className="project-img-one mb-4">
      <img src={Three} alt=""/>
      <div className="project-text-one">
        <h4>Unisaas Website  Design</h4>
        <h6>View project <span><i className="fa-solid fa-arrow-right"></i></span></h6>
      </div>
    </div>

     <div className="project-img-one">
      <img src={Two} alt=""/>
      <div className="project-text-one">
        <h4>Unisaas Website  Design</h4>
        <h6>View project <span><i className="fa-solid fa-arrow-right"></i></span></h6>
      </div>
    </div>


  </div>


</div>
  </div>
</section>
  )
}

export default Proj