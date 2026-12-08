import React from "react";

function RightSection({
  imageUrl,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container mt-2 mt-lg-5 p-4 p-lg-5 ">
      <div className="row border-top pt-5 mt-5 v-align">
        <div className=" col-lg-4 col-sm-12 p-lg-5 p-sm-2 order-2 order-lg-1">
          <h1>{productName}</h1>
          <p
            className="mt-3 text-muted"
            style={{ lineHeight: "1.8em", fontSize: "1.1rem" }}
          >
            {productDescription}
          </p>
          <div>
            <a
              href={learnMore}
              style={{  textDecoration: "none" }}
            >
              Learn More <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
        <div className="col-1"></div>
        <div className="col-lg-7  col-sm-12  text-center order-1 order-lg-2">
          <img src={imageUrl} style={{ width: "87%" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
