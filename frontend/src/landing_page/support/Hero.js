import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
        <div className="p-lg-5 p-2 mx-2 mx-lg-5" id="supportWrapper">
          <h4>Support Portal</h4>
          <a href="">Track Tickets</a>
        </div>
        <div className=" row p-lg-3 p-1 m-5 ">
            <div className="col-lg-6 col-12 p-lg-3 p-1">
               <h2>Search for an answer or browser help topics to create a ticket </h2>
               <input type="text" placeholder="Eg, how do I activate F&O, why is my order getting rejected." />
               <br/>
               <a href="">Track account opeaning</a>
               <a href="">Track segment activation</a>
               <a href="">intraday margins</a>
               <a href="">kite user manual</a>
            </div>
             <div className="col-lg-6 col-12 p-lg-3 p-1  mt-lg-0 mt-3">
                <h2>Features</h2>
                <ol>
                    <li><a href="">Current Takeovers and Delisting - january 2026</a></li>
                    <li><a href="">Latest intraday leverages - MIS & CO</a></li>
                </ol>
                
            </div>
        </div>
    </section>
  );
}

export default Hero;
