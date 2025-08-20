import Fins from "../../assets/fins.png"



const Footer = () => {
  return(
    <div>
      <section id="footer">
  <div className="container">
    <div className="row">
      <div className="col-lg-5">
        <div className="footer-left">
          <img src={Fins} alt=""/>
          <p>We are always open to discuss your project and improve your online presence.</p>
          <div className="yellow-box">
            <div className="box-one">
              <h4>Email me at</h4>
            <h5>contact@website.com</h5>
            </div>
            <div className="box-one">
              <h4>Email me at</h4>
            <h5>contact@website.com</h5>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4 book">
        <div className="footer-right">
          <h2>Lets Talk!</h2>
          <p>We are always open to discuss your project, improve your online presence and help with your UX/UI design challenges.</p>
        </div>
        <div className="icon">
          <i className="fa-brands fa-facebook"></i>
          <i className="fa-brands fa-twitter"></i>
          <i className="fa-brands fa-square-instagram"></i>
          <i className="fa-brands fa-linkedin"></i>
        </div>
      </div>



    </div>
  </div>
</section>

    </div>
  )
}

export default Footer