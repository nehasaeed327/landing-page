import React from "react";

const Features = () => {
  return (
    <>
    <section className="features text-center">
      <div className="container">
        <h2 className="mb-5">Key Advantages</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="d-flex flex-column justify-content-start align-items-center h-100 gap-3 p-4 rounded bg-dark text-white item">
              <img src="img/Frame1.png" alt="Help your team succeed" />
              <h5>Help your team succeed</h5>
              <p>All-in-one dashboard for your entire team.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="d-flex flex-column justify-content-start align-items-center h-100 gap-3 p-4 rounded bg-dark text-white item">
              <img src="img/Frame2.png" alt="Integrate with top work tools" />
              <h5>Integrate with top work tools</h5>
              <p>Use AI to optimize workflow and tasks.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="d-flex flex-column justify-content-start align-items-center h-100 gap-3 p-4 rounded bg-dark text-white item">
              <img src="img/Frame3.png" alt="Work together with your best team" />
              <h5>Work together with your best team</h5>
              <p>Real-time alerts and suggestions for improvements.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

     <section className="more-features d-flex align-items-center justify-content-center text-white">
      <div className="container text-center">
        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
          <h2 className="mb-0">More Features As Your Team Grow</h2>
          <a href="#" className="arrow-btn d-flex justify-content-center align-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="black" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793L10.146 4.354a.5.5 0 1 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 1 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
    </>
  );
};



export default Features;
