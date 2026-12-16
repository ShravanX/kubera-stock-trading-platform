
import React from "react";

function RightSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row align-items-center py-4 py-md-5">

        <div className="col-12 col-md-6 order-1 order-md-2 p-3 p-md-4 text-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{
              maxWidth: "100%",
              height: "auto",
            }}
          />
        </div>

        <div className="col-12 col-md-6 order-2 order-md-1 mt-3 mt-md-0 p-3 p-md-4">
          <div className="p-2 p-md-3">
            <h1 className="mb-3">{productName}</h1>
            <p className="text-muted">{productDesription}</p>
          </div>

         <div className="p-2 p-md-3 d-flex flex-wrap gap-3">
             <a href={tryDemo}>
              Try Demo <i className="fa fa-long-arrow-right ms-2"></i>
            </a>
            
            <a href={learnMore}>
              Learn more <i className="fa fa-long-arrow-right ms-2"></i>
            </a>
          </div>

        
          <div className="p-2 p-md-3 d-flex flex-wrap align-items-center gap-3">
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Get it on Google Play"
                style={{ width: "160px", maxWidth: "100%", height: "auto" }}
              />
            </a>

            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="Download on the App Store"
                style={{ width: "160px", maxWidth: "100%", height: "auto" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RightSection;
