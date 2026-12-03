import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, GraduationCap, Heart, Scale, Factory, Users, Briefcase, ArrowRight } from 'lucide-react';

const industries = [
  {
    icon: Heart,
    title: "Healthcare & Medical",
    description: "Secure printing and scanning for medical, dental and physio clinics, so patient documents aren't left sitting in a tray.",
    features: ["Secure print release (PIN or card)", "Scan to EMR or shared drive", "Priority service available", "Fewer documents left in trays"],
    color: "bg-primary-100",
    iconColor: "text-primary-600"
  },
  {
    icon: GraduationCap,
    title: "Education & Schools",
    description: "Cost-effective printing solutions for schools, universities, and educational institutions.",
    features: ["Budget-friendly options", "High-volume copiers", "Department usage tracking", "Refurbished units available"],
    color: "bg-primary-100",
    iconColor: "text-primary-600"
  },
  {
    icon: Scale,
    title: "Legal & Professional",
    description: "Professional printing services for law firms, accounting practices, and professional service providers.",
    features: ["Secure print release", "Stapling & finishing options", "Scan to document management", "User audit logs"],
    color: "bg-primary-100",
    iconColor: "text-primary-600"
  },
  {
    icon: Building2,
    title: "Government & Municipal",
    description: "Reliable printing solutions for government offices, municipalities, and public sector organizations.",
    features: ["Secure printing", "Usage reporting", "Multi-location support"],
    color: "bg-primary-100",
    iconColor: "text-primary-600"
  },
  {
    icon: Factory,
    title: "Manufacturing & Industrial",
    description: "Printers, label supplies and service for manufacturing plants, warehouses and job sites.",
    features: ["Durable business-class devices", "Zebra label printer supplies", "Shop-floor & office printers", "Service contracts"],
    color: "bg-primary-100",
    iconColor: "text-primary-600"
  },
  {
    icon: Users,
    title: "Non-Profit Organizations",
    description: "Affordable printing solutions for non-profits, charities, and community organizations.",
    features: ["Refurbished equipment options", "Short-term rentals for events", "Simple monthly pricing", "Local support"],
    color: "bg-primary-100",
    iconColor: "text-primary-600"
  },
  {
    icon: Briefcase,
    title: "Small & Medium Business",
    description: "Scalable printing solutions that grow with your business, from startups to established enterprises.",
    features: ["Flexible lease terms", "Flexible service plans", "Automatic toner delivery", "One local contact"],
    color: "bg-primary-100",
    iconColor: "text-primary-600"
  }
];

export default function IndustriesWeServe() {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate('/contact');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Industries We Serve
          </h2>
          <div className="h-1.5 w-24 bg-primary-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Clinics, law offices, schools, municipalities, manufacturers and small businesses all print differently.
            We match the equipment and service plan to how your office actually works.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {industries.map((industry, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:scale-[1.02] transition-all duration-300 flex flex-col h-full"
            >
              <div>
                <div className={`inline-flex items-center justify-center w-14 h-14 ${industry.color} rounded-xl mb-5`}>
                  <industry.icon className={`h-7 w-7 ${industry.iconColor}`} />
                </div>
              
                <h3 className="text-lg font-bold text-gray-900 mb-3 min-h-[56px]">
                  {industry.title}
                </h3>
              
                <p className="text-gray-600 mb-5 leading-relaxed text-sm flex-grow">
                  {industry.description}
                </p>
              </div>
              
              <ul className="space-y-2 mt-auto pt-4 border-t border-gray-100">
                {industry.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-xs text-gray-700">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2 flex-shrink-0"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Call to Action - Styled to match your other sections */}
        <div className="bg-blue-900 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-6">Not Sure What Setup Fits Your Office?</h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Tell us how many people print, roughly how much, and what's frustrating you now. We'll recommend
            a setup and give you a written quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleContactClick}
              className="bg-primary-500 hover:bg-primary-400 text-gray-900 px-8 py-4 rounded-xl text-base font-bold transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <a
              href="tel:306-881-0341"
              className="border-2 border-white/20 hover:bg-white/10 text-white px-8 py-4 rounded-xl text-base font-bold transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Call (306) 881-0341</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}