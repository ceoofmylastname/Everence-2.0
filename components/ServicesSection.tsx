
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, image, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24 mb-32`}>
      {/* Content Side */}
      <motion.div 
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 space-y-6"
      >
        <p className="text-sm font-bold text-[#4A5565] tracking-widest uppercase">0{index + 1}.</p>
        <h3 className="text-4xl lg:text-5xl font-light text-[#1A4D3E] leading-tight">{title}</h3>
        <p className="text-lg text-gray-500 leading-relaxed font-light">{description}</p>
        <a href="#" className="inline-flex items-center gap-2 text-[#1A4D3E] font-semibold group">
          Learn More <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>

      {/* Image Side */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, x: isEven ? 100 : -100 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex-1 w-full"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-[#1A4D3E]/10 mix-blend-multiply"></div>
        </div>
      </motion.div>
    </div>
  );
};

const ServicesSection: React.FC = () => {
  const services = [
    {
      title: "Investment Management",
      description: "Disciplined portfolio construction and asset allocation strategies aligned with your risk tolerance and financial goals. We use market insights and risk analysis to ensure growth.",
      image: "https://picsum.photos/seed/investment/800/600"
    },
    {
      title: "Retirement Planning",
      description: "Strategic retirement income planning, distribution strategies, and legacy planning for long-term financial security. We specialize in IULs and Annuities for fixed income.",
      image: "https://picsum.photos/seed/retirement/800/600"
    },
    {
      title: "Tax & Estate Planning",
      description: "Tax-efficient wealth transfer strategies and estate planning solutions designed to preserve your legacy for the next generation. Protect what you've built.",
      image: "https://picsum.photos/seed/estate/800/600"
    }
  ];

  return (
    <section id="services" className="py-24 lg:py-48 bg-gray-50 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-32 max-w-3xl">
          <p className="text-sm font-bold text-[#4A5565] tracking-widest uppercase mb-6">Our Capabilities</p>
          <h2 className="text-5xl lg:text-7xl font-light text-[#1A4D3E] tracking-tight mb-8">Comprehensive Wealth Solutions</h2>
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            We provide integrated financial planning and investment management services tailored to your unique objectives.
          </p>
        </div>

        <div className="space-y-12">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
