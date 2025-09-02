import React from "react";

const features = [
  {
    title: "Enterprise",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    title: "Everything you need",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    title: "No-code",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
];

const FeaturesList = () => {
  return (
    <section className="features-list-section py-5 text-white">
      <div className="container">
        {features.map((feature, index) => (
          <div className="row align-items-center mb-4" key={index}>
            <div className="col-md-3 fw-bold">{feature.title}</div>
            <div className="col-md-8">
              <p className="mb-0">{feature.description}</p>
            </div>
            <div className="col-md-1 text-end">
              <a
                href="#"
                className="arrow-btn d-inline-flex justify-content-center align-items-center"
              >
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
        ))}
      </div>
    </section>
  );
};

export default FeaturesList;
