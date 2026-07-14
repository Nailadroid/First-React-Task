import "./Home.css";
import { Link } from "react-router-dom";


function Home() {

  return (

    <section className="home-section">


      <div className="home-content">

        <p className="intro-text">
          Hello, I'm
        </p>


        <h1>
          Naila Riaz Khan
        </h1>


        <h2>
          Frontend Developer & Computer Science Student
        </h2>


        <p className="home-description">

          I am a Computer Science student passionate about
          creating responsive and user-friendly web applications.
          I enjoy transforming ideas into interactive digital experiences.

        </p>

        <Link to="/about">
  <button className="primary-btn">
    Explore My Skills
  </button>
</Link>
        


      </div>



      <div className="profile-box">

        <div className="profile-circle">

          NRK

        </div>


      </div>


    </section>

  );

}


export default Home;