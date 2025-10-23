import React from 'react';
import '../Hero/Hero.css'
import HomeCat from '../../Images/home-cat.png';
import Logo from '../../Images/big-logo.png';
import rocet from '../../Images/rocet-cat.png'
import mobilecat from '../../Images/banner-char-mobile.png';
import mobilebenner from '../../Images/big-color-logo.png';


const Hero = () => {
  return (
    <div className="landing-container">
      {/* Background space effect */}
      <div className="background-overlay"></div>

      {/* Main content container */}
      <div className="main-content">
        <div className="content-grid">
          
          {/* Left section with cat image and text */}
              <img 
                src={HomeCat}
                alt="Astronaut Cat"
                className="cat-image"
              />
              <img 
                src={mobilecat}
                alt="Astronaut Cat"
                className="cat-image-mobile"
              />


          {/* Right section with project details */}
          <div className="right-section">
            <div className="project-header">
              {/* <h1></h1> */}
              <img className='big-logo' src={Logo} alt="" />
              <img className='big-logo-mobile' src={mobilebenner} alt="" />

              <p className="subtitle">ELONXCAT is the real <br /> ELONMUSK <br /> SpaceX & X <br /> meme project</p>
            </div>

            <div className="ecosystem-details">
              <p>Advanced Web3 Ecosystem</p>
              <p>STAKING | DEX | AI | GAME | NFT MARKET</p>
              <p>KYC+, Audited</p>
            </div>

            <div className="stats-grid">
              <div className="stat-box">
                <p className="stat-label">Potential of project</p>
                <p className="stat-value">750+</p>
              </div>
              <div className="stat-box">
                <p className="stat-label">Market cap Target</p>
                <p className="stat-value">$150.52M</p>
              </div>
              <div className="stat-box">
                <p className="stat-label">Investors</p>
                <p className="stat-value">1750</p>
              </div>
            </div>

            <div className="button-container">
              <button className="btn white-paper">WHITE PAPER</button>
              <button className="btn audit">AUDIT</button>
            </div>
          </div>

          <img className='rocet-image' src={rocet} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Hero;