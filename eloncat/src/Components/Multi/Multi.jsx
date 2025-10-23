// import React, { Profiler } from 'react';
import "../Multi/Multi.css";
import sec13 from '../../Images/sec13_right.png';



const Multi = () => {
  return (
  <div className="multi-bridge-utility-section">
    <h1 className="multi-title">MULTI BRIDGE UTILITY</h1>
    <div className="multi-flex-box-containet">
      <img src={sec13} alt="" />
      <div className="multi-right-content">
        <p>Our own technology called X supports this multi-chain. X supports chain migration capabilities, allowing ELONXCAT holders to freely traverse the best cryptocurrency chains.</p>
        <p>ELONXCAT is a Meme token built on a multi-chain network spanning BNB Chain, Ethereum, Polygon, Solana, and Tron.</p>
        <p>ELONXCAT strives to unite the cryptocurrency meme community and be a pioneer in multi-chain utility.</p>
        <p>Our goal is to have our name shine on every DEX, every CEX, and everywhere else.</p>
        <p>Leveraging X`s superior bridging technology that graces the five most active blockchains excluding Bitcoin, $ELONXCAT becomes multi-chain seamlessly in just a few clicks, with virtually no gas fees to worry about.</p>
        <p>X will continue to expand these multi-chains in the future.</p>
      </div>
    </div>
  </div>
  );
};

export default Multi;