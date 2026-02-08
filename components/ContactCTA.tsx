
import React from 'react';

const ContactCTA: React.FC = () => {
  return (
    <section className="py-32 px-6 lg:px-12 bg-gray-50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <h2 className="text-5xl lg:text-7xl font-light text-[#1A4D3E] tracking-tight">Begin Your Financial Journey</h2>
        <p className="text-xl text-gray-500 font-light leading-relaxed">
          Schedule a complimentary consultation to discuss your financial objectives and how we can assist in achieving them.
        </p>
        <button className="bg-[#1A4D3E] text-white px-12 py-5 rounded-md text-lg font-medium hover:bg-[#1A4D3E]/90 hover:scale-105 transition-all shadow-xl shadow-[#1A4D3E]/10">
          Contact Us
        </button>
      </div>
    </section>
  );
};

export default ContactCTA;
