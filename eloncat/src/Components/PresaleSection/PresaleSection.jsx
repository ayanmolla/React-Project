// import React, { Profiler } from 'react';
import "../PresaleSection/PresaleSection.css";
import s1cat from '../../Images/sec1_right.png';
import Rarrow from '../../Images/right-arrow.png';
import symbol1 from '../../Images/symbol.png';
// import symbol2 from '../../Images/T-img.png';
import catprofile from '../../Images/cat-profile.png';
import { FaRegCopy } from 'react-icons/fa';



const PresaleSection = () => {
  return (

    <div className="PresaleSection-main">
      <div className="presale-container">
        <div className="presale-timer-container">
        <h1 className="presale-timer-title">Join the Presale <span className="presale-tier-1">Tier 1 <img src={Rarrow} alt="" /></span></h1>
        <div className="presale-timer">
          <div className="presale-timer-digit">0</div>
          <div className="presale-timer-colon">:</div>
          <div className="presale-timer-digit">5</div>
          <div className="presale-timer-colon">:</div>
          <div className="presale-timer-digit">5</div>
          <div className="presale-timer-colon">:</div>
          <div className="presale-timer-digit">1</div>
        </div>
        
        <p className="presale-stats">
          Raised: $106797.937 <br />
          ELONXCAT sold: 118664374012.880
        </p>
        <p className='presale-stats-bold'>Balance NaN</p>
        </div>
        <div className="bsc-network-card">
          <button className="bsc-network-title"><img src={symbol1} alt="" />BSC Network</button>
          <div className="bsc-network-buttons">
            <button className="bsc-network-button">BNB</button>
            <button className="bsc-network-button">USDT</button>
          </div>
        </div>
        <div className="presale-input">
          <label htmlFor="">1ELONXCAT = $0.0000009</label>
          <div className="presale-inp-style">
            <input type="text" name="" id="" />
            <span className='presale-inp-style-img'>
              <img src={symbol1} alt="" />
            </span>
          </div>

          <label htmlFor="">Amount in ELONXCAT receive</label>
          <div className="presale-inp-style">
            <input type="text" name="" id="" />
            <span className='presale-inp-style-img'>
              <img src={catprofile} alt="" />
            </span>
          </div>
        </div>
        <button className="bsc-network-title-bottom"><img src={symbol1} alt="" />BSC Network</button>
        <p className='presale-copy'>Contract Address: <span>0xA4b3445A...0FE05bFF5a  </span><FaRegCopy /></p>
        <p className='presale-copy'>Contract Address: <span>0xA4b3445A...0FE05bFF5a  </span><FaRegCopy /></p>
      </div>
      <img className='jumping-cat-right' src={s1cat} alt="" />
    </div>
  );
};

export default PresaleSection;