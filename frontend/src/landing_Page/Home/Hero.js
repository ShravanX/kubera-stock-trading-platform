import React from "react";
import "./Hero.css";
import { useNavigate } from "react-router-dom";

function Hero() {
    const navigate = useNavigate();
    
    return (
        <div className="container py-5">
            <div className="row text-center">
                <div className="col-12">
                    <img
                        src="/media/images/homeHero.png"
                        alt="Home Hero"
                        className="img-fluid mb-4 hero-img"
                    />

                    <h1 className="hero-title">
                        Invest in everything
                    </h1>

                    <p className="hero-description">
                        Online platform to invest in stocks, derivatives,
                        mutual funds, and more
                    </p>

                    <button
                        className="btn btn-primary signup-btn"
                        onClick={() => navigate("/Signup")}
                    >
                        Signup Now
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Hero;