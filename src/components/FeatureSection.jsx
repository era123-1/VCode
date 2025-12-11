import { features } from "../constants";

const FeatureSection = () => {
  return (
    <div className="relative mt-20 border-b border-gray-800 min-h-[800px] px-4 lg:px-20">
      {/* Section Header */}
      <div className="text-center">
        <span className="bg-gray-800 text-blue-500 rounded-full h-6 text-sm font-medium px-3 py-1 uppercase">
          Feature
        </span>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-8 lg:mt-16 tracking-tight font-extrabold text-white">
          Easily build{" "}
          <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-transparent bg-clip-text">
            your code
          </span>
        </h2>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 lg:mt-20 items-stretch">
        {features.map((feature, index) => (
          <div key={index} className="flex">
            <div className="flex items-start space-x-4 bg-gray-900 p-6 rounded-xl hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 flex-col justify-between w-full">
              
              {/* Icon */}
              <div className="flex-shrink-0 h-12 w-12 flex justify-center items-center bg-gray-800 text-blue-500 rounded-full text-2xl">
                {feature.icon}
              </div>

              {/* Text */}
              <div className="mt-4">
                <h5 className="text-xl font-semibold text-white mb-2">
                  {feature.text}
                </h5>
                <p className="text-gray-400 text-md">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;


