import React from "react";

function Univers() {
  return (
    <div className="container p-3 p-lg-5 border-top">
      <div className="row text-center">
        <h2>The Zerodha Universe</h2>
        <p className="text-muted mt-4 fs-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-lg-4 col-12 p-3 mt-5">
            <img src="media/images/smallcaseLogo.png" style={{width:"55%"}}/> 
            <p className="test-small text-muted mt-2"> Thematic investment platform that helps you invest in diversified bascket of stock on ETFs.</p>
        </div>
        <div className="col-lg-4 col-12 p-3 mt-5">
            <img src="media/images/zerodhaFundhouse.png" style={{width:"55%"}}/>
            <p className="test-small text-muted mt-2" >Our asset managment venture that is creating simple and transparent index funds.</p>
        </div>
        <div className="col-lg-4 col-12 p-3 mt-5">
            <img src="media/images/sensibullLogo.svg" style={{width:"55%"}}/>
            <p className="test-small text-muted mt-2"> Options trading platform that lets help you create strategies, analyze positions, and examine data points.</p>
        </div>
         <div className="col-lg-4 col-12 p-3 mt-5">
            <img src="media/images/streakLogo.png" style={{width:"55%"}}/> 
            <p className="test-small text-muted mt-2">Systematic trading platform that allows you to create and backtest strategies without coding.</p>
        </div>
        <div className="col-lg-4 col-12 p-3 mt-5">
            <img src="media/images/dittoLogo.png" style={{width:"55%"}}/>
            <p className="test-small text-muted mt-2">Personalize advice on life and health insurance. No spam and no mis-selling.</p>
        </div>
        <div className="col-lg-4 col-12 p-3 mt-5">
            <img src="media/images/goldenpiLogo.png" style={{width:"55%"}}/>
            <p className="test-small text-muted mt-2"> Bonds trading platform that helps you invest in diversified bascket of stock on ETFs.</p>
        </div>
        <button className='p-2 btn btn-primary fs-6 mb-5 mt-5 ' style={{width:"35%", margin:"0 auto",}}>Sign up for free</button>
      </div>
    </div>
  );
}

export default Univers;