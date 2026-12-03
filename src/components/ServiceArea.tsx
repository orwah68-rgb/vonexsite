import React from 'react';
import { MapPin, Truck, Clock, Phone } from 'lucide-react';

const serviceAreas = [
  {
    city: "Saskatoon",
    description: "Our home base — same-business-day repair response for service clients",
    services: ["Onsite repairs", "Local delivery & setup", "Preventive maintenance", "Toner delivery"]
  },
  {
    city: "Regina",
    description: "Leasing, service and supplies for Regina businesses",
    services: ["Scheduled & priority service visits", "Equipment delivery & setup", "Toner shipping", "Remote support"]
  },
  {
    city: "Surrounding communities",
    description: "Warman, Martensville, Rosthern, North Battleford and nearby",
    services: ["Equipment delivery", "Scheduled service visits", "Toner shipping", "Remote support"]
  }
];

export default function ServiceArea() {
  return (
    <section id="service-area" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Serving Saskatoon & Regina
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're based in Saskatoon and work with businesses in Saskatoon, Regina and nearby communities.
            Ask us about response times for your location when you call.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {serviceAreas.map((area, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ml-3">{area.city}</h3>
              </div>
              <p className="text-gray-600 mb-4 text-sm">{area.description}</p>
              <ul className="space-y-1">
                {area.services.map((service, serviceIndex) => (
                  <li key={serviceIndex} className="flex items-center text-xs text-gray-600">
                    <div className="w-1 h-1 bg-blue-600 rounded-full mr-2"></div>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Local Delivery</h3>
              <p className="text-gray-600">Delivery and setup within Saskatoon and area</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Response</h3>
              <p className="text-gray-600">Same-business-day in Saskatoon; scheduled and priority visits in Regina</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Local Support</h3>
              <p className="text-gray-600">Saskatoon-based support team that understands your needs</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}