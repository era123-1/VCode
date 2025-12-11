import { CheckCircle2 } from "lucide-react";
import { pricingOptions } from "../constants";

const Pricing = () => {
  return (
    <div className="mt-20 px-4 lg:px-20">
      {/* Section Title */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-tight font-extrabold text-white">
        Pricing
      </h2>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-10">
        {pricingOptions.map((option, index) => (
          <div key={index}>
            <div className="p-8 border border-gray-800 rounded-3xl bg-gray-900 hover:shadow-xl hover:shadow-indigo-500/50 transition-all duration-300">
              
              {/* Plan Title */}
              <p className="text-3xl sm:text-4xl font-bold mb-4 text-white text-center">
                {option.title}
                {option.title === "Pro" && (
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-transparent bg-clip-text text-xl ml-2">
                    (Most Popular)
                  </span>
                )}
              </p>

              {/* Price */}
              <p className="text-center mb-6">
                <span className="text-4xl sm:text-5xl font-extrabold text-white">{option.price}</span>
                <span className="text-gray-400 text-lg ml-1">/Month</span>
              </p>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {option.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-300">
                    <CheckCircle2 className="text-blue-500 mr-3" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Subscribe Button */}
              <a
                href="#"
                className="block text-center w-full py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
              >
                Subscribe
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;


