import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <div className="mt-20 px-4 lg:px-20 tracking-wide">
      {/* Section Title */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20 font-extrabold text-white">
        What People are Saying
      </h2>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="p-2 flex">
            <div className="bg-gray-900 rounded-3xl p-6 border border-gray-800 shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 flex flex-col justify-between w-full">
              
              {/* Testimonial Text */}
              <p className="text-gray-300 text-md mb-6">{testimonial.text}</p>

              {/* User Info */}
              <div className="flex mt-auto items-start">
                <img
                  className="w-14 h-14 mr-4 rounded-full border-2 border-blue-500 object-cover"
                  src={testimonial.image}
                  alt={testimonial.user}
                />
                <div>
                  <h6 className="text-white font-semibold">{testimonial.user}</h6>
                  <span className="text-gray-400 text-sm italic">
                    {testimonial.company}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;



