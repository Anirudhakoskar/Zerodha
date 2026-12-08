import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-2 p-4 p-lg-5 ">
      <div className="row border-top pt-5 mt-5">
        <div className="col-lg-7  col-sm-12 mb-2 text-center">
          <img src={imageUrl} style={{ width: "87%", }} />
        </div>
        <div className="col-1"></div>
        <div className=" col-lg-4 col-sm-12 p-lg-5 p-2">
          <h1>{productName}</h1>
          <p
            className="mt-3 text-muted"
            style={{ lineHeight: "1.8em", fontSize: "1.1rem" }}
          >
            {productDescription}
          </p>
          <div>
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try Demo <i class="fa-solid fa-arrow-right"></i>
            </a>
            <a
              href={learnMore}
              style={{ marginLeft: "50px", textDecoration: "none" }}
            >
              Learn More <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="mt-4">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore}>
              <img
                src="media/images/appStoreBadge.svg"
                style={{ marginLeft: "50px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
