import React from 'react';

function Hero() {
    return ( 
        <div className='container p-lg-5 p-4 mb-3'>
            <div className='row text-center'>
                <img src='media/images/landing!.svg' alt='Hero Image' className='mb-5' />
                <h1 className='mt-lg-5 mt-2'>Invest in everything</h1>
                <p>Online platform to invest in stock, derivatives, mutual funds, and more</p>
                <button className='p-2 btn btn-primary fs-6 mb-5 mt-lg-5 mt-2 ' style={{width:"35%", margin:"0 auto",}}>Signup now</button>
            </div>

        </div>
    );
}

export default Hero;