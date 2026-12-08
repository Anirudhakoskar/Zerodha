import React from 'react';

function Stats() {
    return ( 
        <div className='container p-lg-5 p-4  mb-5 mt-3' >
            <div className='row' >
                <div className='col-lg-6 col-sm-12' >
                    <h1 className='fs-2 mb-5 mt-5'>Trust with confidence</h1>
                    <h2  className='fs-4'>Customer-first always</h2>
                    <p className='text-muted'>That's why 1.3+ crore customer trust Zerodha trust Zerodha with ₹3.5+ lakh crores worth of equity investments.</p>

                    <h2  className='fs-4'>No spam or gimimicks</h2>
                    <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>

                    <h2  className='fs-4'>The Zerodha universe</h2>
                    <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offers you tailored services spcific to your needs.</p>

                    <h2  className='fs-4'>Do better with money</h2>
                    <p className='text-muted'>With initiatives like Nudge and kill Switch, we don't just facilitate tranactions, but actively help you do better with your money.</p>
                </div>
                <div className='col-lg-6 col-sm-12 text-center' >
                    <img src='media/images/ecosystem.png' style={{width:"85%"}}/>
                    <div className='text-center'>
                        <a href='#' style={{textDecorationLine: 'none'}}>
                            Explore our products <i class="fa-solid fa-arrow-right"></i>
                        </a> &nbsp; &nbsp;
                        <a href='#' style={{textDecorationLine: 'none'}}>
                           Try Kite demo <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;