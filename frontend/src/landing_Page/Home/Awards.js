import React from "react";
import "./Awards.css";

function Awards() {
    return (
        <div className="container awards-section mt-5">
            <div className="row align-items-center">

                {/* Left side: Image */}
                <div className="col-12 col-md-6 p-3 p-md-5 text-center">
                    <img
                        src="media/images/largestBroker.svg"
                        alt="Largest stock broker in India"
                        className="img-fluid awards-img"
                    />
                </div>

                {/* Right side: Content */}
                <div className="col-12 col-md-6 p-3 p-md-4">
                    <h1 className="awards-title">
                        Largest stock broker in India
                    </h1>

                    <p className="awards-description">
                        2+ million Zerodha clients contribute to over 15%
                        of all retail order volumes in India daily by
                        trading and investing in:
                    </p>

                    <div className="row mt-4">
                        <div className="col-6">
                            <ul>
                                <li>Futures and Options</li>
                                <li>Commodity derivatives</li>
                                <li>Currency derivatives</li>
                            </ul>
                        </div>

                        <div className="col-6">
                            <ul>
                                <li>Stocks &amp; IPOs</li>
                                <li>Direct mutual funds</li>
                                <li>Bonds</li>
                            </ul>
                        </div>
                    </div>

                    <img
                        src="media/images/pressLogos.png"
                        alt="Press logos"
                        className="img-fluid press-logos"
                    />
                </div>
            </div>
        </div>
    );
}

export default Awards;