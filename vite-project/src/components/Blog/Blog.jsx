
import Laptop from "../../assets/laptop.png"
import Women from "../../assets/women.png"
import Apple from "../../assets/apple.png"



const Blog = () => {
  return(
    <div>
   <section id="blog">
  <div className="container">
    <div className="our">
      <h2>Our blog</h2>
    </div>
    <div className="row">
      <div className="col-lg-4">
        <div className="blog-part">
          <img src={Laptop} alt=""/>
          <h6>19 Jan 2022</h6>
          <h5>How one Webflow user grew his single person consultancy from $0-100K in 14 months</h5>
          <p>See how pivoting to Webflow changed one person’s sales strategy and allowed him to attract</p>
          <button><a href="">Read More <span><i className="fa-solid fa-arrow-right"></i></span></a></button>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="blog-part">
          <img src={Women} alt=""/>
          <h6>19 Jan 2022</h6>
          <h5>How one Webflow user grew his single person consultancy from $0-100K in 14 months</h5>
          <p>See how pivoting to Webflow changed one person’s sales strategy and allowed him to attract</p>
          <button><a href="">Read More <span><i className="fa-solid fa-arrow-right"></i></span></a></button>
        </div>
      </div>


      <div className="col-lg-4">
        <div className="blog-part">
          <img src={Apple} alt=""/>
          <h6>19 Jan 2022</h6>
          <h5>How one Webflow user grew his single person consultancy from $0-100K in 14 months</h5>
          <p>See how pivoting to Webflow changed one person’s sales strategy and allowed him to attract</p>
          <button><a href="">Read More <span><i className="fa-solid fa-arrow-right"></i></span></a></button>
        </div>
      </div>


    </div>
  </div>
</section>
    </div>
  )
}

export default Blog