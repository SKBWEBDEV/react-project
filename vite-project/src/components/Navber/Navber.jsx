
import logo from "../../assets/react.svg";
import "./Navber.css"


const Navber = () => {
  return(
    <div>
      <nav className="navbar navbar-expand-lg ">
  <div className="container">
    <a className="navbar-brand" href="#">
      <img src={logo} alt="" />
    </a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav m-auto mb-2 mb-lg-0" >
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="about.html">About us</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="fetures.html">Features</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="pricing.html">Pricing</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="faq.html">FAQ</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="blog.html">Blog</a>
        </li>
      
      </ul>
      <div className="button">
        <button><a href="">Contact us</a></button>
      </div>
    </div>
  </div>
</nav>
    </div>
  )
}
export default Navber