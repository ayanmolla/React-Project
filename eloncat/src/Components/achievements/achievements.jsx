import React from 'react';
import '../achievements/achievements.css';
import sec3_1 from '../../Images/sec3_1.png'
import sec3_2 from '../../Images/sec3_2.png'
import sec3_3 from '../../Images/sec3_3.png'
import sec3_4 from '../../Images/sec3_4.png'

const Achievements = () => {
  return (
    <div className="achievements">
        <div className="Achievement-container">
        <h1 className="Achievement-container-h1">ELONXCAT ACHIEVEMENTS</h1>
        <div className="Achievements">
            <div className="Achievement">
            <div className="Achievement-icon"><img src={sec3_1} alt="" /></div>
            <p className="Achievement-price">$ELONXCAT swap</p>
            <p className="Achievement-description">
                The initial presale price is set at $0.0000009, which will change to Achievement 2 after 20 days.
            </p>
            <div className="Achievement-box">
                <div className="Achievement-box-in">
                    <p>Ecosystem Percentage</p>
                    <span>30%</span>
                </div>
                <div className="Achievement-box-in">
                    <p>Status</p>
                    <span>SOON</span>
                </div>
                <div className="Achievement-box-in">
                    <div className="soon-view">
                        SOON
                    </div>
                </div>
            </div>

            </div>
            <div className="Achievement">
            <div className="Achievement-icon"><img src={sec3_2} alt="" /></div>
            <p className="Achievement-price">ELONXCAT QUEST GAME</p>
            <p className="Achievement-description">
                The price of this Achievement is set at $0.000001 from the presale, which will change to Achievement 3 after 20 days.
            </p>
            <div className="Achievement-box">
                <div className="Achievement-box-in">
                    <p>Ecosystem Percentage</p>
                    <span>30%</span>
                </div>
                <div className="Achievement-box-in">
                    <p>Status</p>
                    <span>SOON</span>
                </div>
                <div className="Achievement-box-in">
                    <div className="soon-view">
                        SOON
                    </div>
                </div>
            </div>

            </div>
            <div className="Achievement">
            <div className="Achievement-icon"><img src={sec3_3} alt="" /></div>
            <p className="Achievement-price">ELONXCAT NFT Marketplace</p>
            <p className="Achievement-description">
                The price of this Achievement is set at $0.000005 from the presale, which will change to end price after 20 days.
            </p>
            <div className="Achievement-box">
                <div className="Achievement-box-in">
                    <p>Ecosystem Percentage</p>
                    <span>30%</span>
                </div>
                <div className="Achievement-box-in">
                    <p>Status</p>
                    <span>SOON</span>
                </div>
                <div className="Achievement-box-in">
                    <div className="soon-view">
                        SOON
                    </div>
                </div>
            </div>

            </div>
            <div className="Achievement">
            <div className="Achievement-icon"><img src={sec3_4} alt="" /></div>
            <p className="Achievement-price">ELONXCAT AI</p>
            <p className="Achievement-description">
                The presale price of this Achievement is $0.0000009, which will ELONXCAT presale end With this Price.
            </p>
            <div className="Achievement-box">
                <div className="Achievement-box-in">
                    <p>Ecosystem Percentage</p>
                    <span>30%</span>
                </div>
                <div className="Achievement-box-in">
                    <p>Status</p>
                    <span>SOON</span>
                </div>
                <div className="Achievement-box-in">
                    <div className="soon-view">
                        SOON
                    </div>
                </div>
            </div>

            </div>
        </div>
        </div>
    </div>
  );
};

export default Achievements;