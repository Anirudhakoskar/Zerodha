import React from "react";
import { Link } from "react-router-dom";

function Team() {
  return (
    <div className="container">
      <div className="row p-3  mt-5 border-top">
        <h1 className=" text-center ">People</h1>
      </div>

      <div className="row p-3 text-muted">
        <div className="col-lg-6 col-sm-12 p-lg-5 p-sm-3 text-center">
          <img
            src="media/images/image.jpeg"
            style={{ borderRadius: "100%", width: "60%", height:"auto" }}
          />
          <h4 className="mt-5 ">Anirudh Akosakr</h4>
          <h5>Founder, CEO</h5>
        </div>
        <div className="col-lg-6 col-sm-12 p-lg-5 p-sm-3 mt-2">
          <p>
            Anirudh bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <br />
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <br />
          <p>Playing Football is his zen.</p>
          <p>
            Connect on
            <Link to="/" style={{ textDecoration: "none" }}>
              Homepage
            </Link>
            /
            <a href="" style={{ textDecoration: "none" }}>
              TradingQnA
            </a>
            /
            <a href="" style={{ textDecoration: "none" }}>
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
