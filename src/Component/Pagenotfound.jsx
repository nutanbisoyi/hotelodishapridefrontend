import React from "react";
import { Link } from "react-router-dom";
import "./pagenotfound.css";

const Pagenotfound = () => {
  return (
    <div className="notfound-container">
      <h1 className="notfound-code">404</h1>
      <h2 className="notfound-title">Page Not Found</h2>
      <p className="notfound-text">
        Oops! The page you’re looking for doesn’t exist.
      </p>

      <Link to="/" className="notfound-button">
        Go Back Home
      </Link>
    </div>
  );
};

export default Pagenotfound;
