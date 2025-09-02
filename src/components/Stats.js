import React from 'react';


const statsData = [
  { value: '92K+', label: 'Active Users' },
  { value: '2.3k+', label: 'Companies' },
  { value: '198+', label: 'Countries' },
  { value: '76%', label: 'Efficiency Increase' },
];

const Stats = () => {
  return (
    <section className="stats text-center py-5">
      <div className="container">
        <div className="row g-4">
          {statsData.map((stat, index) => (
            <div className="col-md-3" key={index}>
              <div className="stat">{stat.value}</div>
              <small>{stat.label}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
