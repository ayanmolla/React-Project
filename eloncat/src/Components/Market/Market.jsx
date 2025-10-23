// import React, { Profiler } from 'react';
import "../Market/Market.css";
import catGrupe from '../../Images/sec5_right.png';
import catCoin1 from '../../Images/sec5_1.png';
import catCoin2 from '../../Images/sec5_2.png';
import catCoin3 from '../../Images/sec5_3.png';



const Market = () => {
  return (
  <div className="Market-bridge-utility-section">
    <h1 className="Market-title">Market BRIDGE UTILITY</h1>
    <div className="Market-flex-box-containet">
      <div className="Market-right-content">
        <div className="Market-same-content">
          <img src={catCoin1} alt="" />
          <div className="Market-box-mini">
            <h2>Unique collections</h2>
            <p>ELONXCAT Coin NFT marketplace has unique collections with special and different features.</p>
          </div>
        </div>
        <div className="Market-same-content">
          <img src={catCoin2} alt="" />
          <div className="Market-box-mini">
            <h2>Launch at the same time as the project</h2>
            <p>ELONXCAT Coin NFTs will be listed along with the project itself in all global markets as well as the project`s own market.</p>
          </div>
        </div>
        <div className="Market-same-content">
          <img src={catCoin3} alt="" />
          <div className="Market-box-mini">
            <h2>NFT Box and Airdrop</h2>
            <p>The market has an NFT box as well as a large airdrop program that will be activated during the token presale.</p>
          </div>
        </div>
      </div>
      <img src={catGrupe} alt="" />
    </div>
  </div>
  );
};

export default Market;