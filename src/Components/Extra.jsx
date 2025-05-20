// AboutAndHowItWorks.jsx

import React from 'react';

const Extra = () => {
  return (
    <div className="bg-gray-100 text-gray-800">
      
      {/* About Us Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">About Us</h2>
        <p className="text-center max-w-3xl mx-auto text-lg">
          We are a global freelancing platform connecting talented professionals with clients around the world. 
          Whether you're a developer, designer, writer, or marketer — we make remote work simple, safe, and rewarding.
        </p>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-6 bg-white text-gray-900">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">1. Post a Project</h3>
            <p>Clients post their job or task with requirements and budget. Freelancers start bidding instantly.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">2. Hire the Best</h3>
            <p>Browse bids, review profiles, and hire the freelancer that best matches your needs.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">3. Complete & Pay</h3>
            <p>Work gets done, revisions are made if needed, and secure payments are released upon satisfaction.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Extra;
