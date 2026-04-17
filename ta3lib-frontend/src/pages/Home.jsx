import { Link } from "react-router-dom";
import "../styless/Home.css";

function Home() {
  return (
    <div className="home-container">
      
      <h1 className="home-title">🫙 Ta3lib</h1>
      <br></br>

      <p className="home-subtitle">
        منصة لحجز مواعيد تعليب الطعام بسهولة
      </p>

      <p className="home-text">
        احجز موعدك لتحضير وتعبئة الطعام بطريقة منظمة وسهلة
      </p>

      <div className="home-buttons">
        <Link to="/register" className="btn btn-primary">
          تسجيل
        </Link>

        <Link to="/login" className="btn btn-secondary">
        الدخول
        </Link>
      </div>

    </div>
  );
}

export default Home;