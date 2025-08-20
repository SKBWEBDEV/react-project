import Right from "../../assets/right.png"
import Ruler from "../../assets/ruler.png"
import Massge from "../../assets/massege.png"
import Clock from "../../assets/clock.png"
import Notes from "../../assets/notes.png"
import Man from "../../assets/man.png"


const Des = () => {
  return(
    <section id="design">
  <div className="container">
    <div className="row">
      <div className="col-lg-6 m-auto text-center">
        <div className="design-top">
          <p>Features</p>
          <h2>Design that solves problems, one product at a time</h2>
        </div>
      </div>
    </div>

    <div className="row">
      <div className="col-lg-4">
        <div className="design-box mb-4">
          <img src={Man} alt=""/>
          <h4>Uses Client First</h4>
          <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
        </div>
      </div>

       <div className="col-lg-4">
        <div className="design-box">
          <img src={Right} alt=""/>
          <h4>Two Free Revision Round</h4>
          <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
        </div>
      </div>

       <div className="col-lg-4">
        <div className="design-box">
          <img src={Ruler} alt=""/>
          <h4>Template Customization</h4>
          <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
        </div>
      </div>

    </div>


    <div className="row">
      <div className="col-lg-4">
        <div className="design-box-two">
           <img src={Massge} alt=""/>
          <h4>24/7 Support</h4>
          <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="design-box-two">
           <img src={Clock} alt=""/>
          <h4>Quick Delivery</h4>
          <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
        </div>
      </div>

        <div className="col-lg-4">
        <div className="design-box-two">
           <img src={Notes} alt=""/>
          <h4>Hands-on approach</h4>
          <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
        </div>
      </div>

    </div>

  </div>
</section>
  )
}


export default Des