
import React from 'react';
import { motion } from 'framer-motion';

const TrustSection: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-8">
            <p className="text-sm font-bold text-[#4A5565] tracking-widest uppercase">Our Approach</p>
            <h2 className="text-5xl lg:text-6xl font-light text-[#1A4D3E] tracking-tight leading-tight">Built on Trust and Transparency</h2>
            <div className="space-y-6 text-lg text-gray-500 font-light leading-relaxed">
              <p>For over 25 years, we have served as a trusted advisor to families and institutions, providing objective guidance and disciplined investment management.</p>
              <p>Our fiduciary commitment ensures that we always act in your best interest, with transparent fee structures and comprehensive reporting.</p>
            </div>
          </div>

          <div className="space-y-12">
            {[
              { title: "Fiduciary Standard", desc: "We are bound by fiduciary duty to prioritize your interests above all else in every recommendation.", highlight: true },
              { title: "Personalized Service", desc: "Each client relationship is unique, with strategies tailored to your specific goals and circumstances.", highlight: false },
              { title: "Comprehensive Planning", desc: "We coordinate all aspects of your financial life, from investments to taxes to estate planning.", highlight: false }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className={`pl-8 border-l-2 ${item.highlight ? 'border-[#1A4D3E]' : 'border-gray-200'}`}
              >
                <h3 className="text-2xl font-semibold text-[#1A4D3E] mb-3">{item.title}</h3>
                <p className="text-gray-500 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
