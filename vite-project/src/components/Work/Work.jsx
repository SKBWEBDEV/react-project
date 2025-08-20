
import pointer from "../../assets/one.png"


const Work = () => {
  return(

       <div>
    <section id="work">
      <div className="container">
        <div className="row">

          <div className="col-lg-4">
            <div className="work-left">
              <h2>How we work</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
              <h6>Get in touch with us <span><i className="fa-solid fa-arrow-right"></i></span></h6>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="work-right">
              <img src={pointer} alt="" />
              <h4>Strategy</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
            </div>

            <div className="work-right">
              <img src={pointer} alt="" />
              <h4>Strategy</h4>
              <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam.</p>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="work-right">
              <img src={pointer} alt="" />
              <h4>Strategy</h4>
              <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam.</p>
            </div>

            <div className="work-right">
              <img src={pointer} alt="" />
              <h4>Strategy</h4>
              <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
        </div>
   
  )
}

export default Work