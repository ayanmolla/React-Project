import React from "react";
import "./PresaleTiers.css";
import coin1 from '../../Images/coin_1.png';
import coin2 from '../../Images/coin_2.png';
import coin3 from '../../Images/coin_3.png';
import coin4 from '../../Images/coin_4.png';

const PresaleTiers = () => {
  return (
    <div className="presaleTires-container">
      <h1 className="presaleTires-container-h1">ELONXCAT <br /> PRESALE TIERS</h1>
      <p className="presaleTires-container-p">ELONXCAT - Total Supply: 500,000,000,000,000</p>
      <div className="tiers">
        <div className="tier">
          <div className="coin-icon"><img src={coin1} alt="" /></div>
          <h2 className="tier-title tier-title-1">Tier 1</h2>
          <p className="tier-price">$0.0000009</p>
          <p className="tier-description">
            The initial presale price is set at $0.0000009, which will change to Tier 2 after 20 days.
          </p>
        </div>
        <div className="tier">
          <div className="coin-icon"><img src={coin2} alt="" /></div>
          <h2 className="tier-title tier-title-2">Tier 2</h2>
          <p className="tier-price">$0.000001</p>
          <p className="tier-description">
            The price of this tier is set at $0.000001 from the presale, which will change to Tier 3 after 20 days.
          </p>
        </div>
        <div className="tier">
          <div className="coin-icon"><img src={coin3} alt="" /></div>
          <h2 className="tier-title tier-title-3">Tier 3</h2>
          <p className="tier-price">$0.000005</p>
          <p className="tier-description">
            The price of this tier is set at $0.000005 from the presale, which will change to end price after 20 days.
          </p>
        </div>
        <div className="tier">
          <div className="coin-icon"><img src={coin4} alt="" /></div>
          <h2 className="tier-title tier-title-4">Tier 4</h2>
          <p className="tier-price">$0.0000009</p>
          <p className="tier-description">
            The presale price of this tier is $0.0000009, which will ELONXCAT presale end With this Price.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PresaleTiers;
