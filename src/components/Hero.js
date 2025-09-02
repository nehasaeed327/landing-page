import React from 'react';


const Hero = () => {
  return (
    <section className="hero">
      <div className="container-fluid">
        <div className="row align-items-center">
          
          {/* Left Column */}
          <div className="col-md-6 px-5 mb-3">
            <h1 className="text-start">Manage Your Big Project</h1>
            <p className="lead text-start">Start your team’s productivity journey today.</p>
            <a href="#" className="btn btn-outline-light d-inline-flex align-items-center gap-2">
              Get Started
              <span className="arrow-circle d-flex justify-content-center align-items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793L10.146 4.354a.5.5 0 1 1 .708-.708l4.0 4a.5.5 0 0 1 0 .708l-4.0 4a.5.5 0 1 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                </svg>
              </span>
            </a>
          </div>

          {/* Right Column */}
          <div className="col-md-6">
            <img src="img/banner.jpg" alt="Banner" className="img-fluid" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
