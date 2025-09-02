import React from "react";

const FinalCTA = () => {
  return (
    <section className="more-features d-flex align-items-center justify-content-center text-white">
      <div className="container text-center">
        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
          <h2 className="mb-0">Start and Move Forward</h2>
          <a href="#" className="arrow-btn d-flex justify-content-center align-items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="black"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M1 8a.5.5 0 0 1 .5-.5h11.793L10.146 4.354a.5.5 0 1 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 1 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
