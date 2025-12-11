import { CheckCircle2 } from "lucide-react";
import codeImg from "../assets/code.jpg";
import { checklistItems } from "../constants";

const Workflow = () => {
  return (
    <div className="mt-20 px-4 lg:px-20">
      {/* Section Title */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mt-6 tracking-tight font-extrabold text-white">
        Accelerate your{" "}
        <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-transparent bg-clip-text">
          coding workflow.
        </span>
      </h2>

      {/* Content */}
      <div className="flex flex-col lg:flex-row mt-12 gap-12 items-center justify-center">
        {/* Image */}
        <div className="w-full lg:w-1/2">
          <img
            src={codeImg}
            alt="Coding"
            className="rounded-2xl shadow-xl shadow-indigo-500/50 border border-gray-700"
          />
        </div>

        {/* Checklist */}
        <div className="w-full lg:w-1/2">
          {checklistItems.map((item, index) => (
            <div key={index} className="flex mb-10">
              {/* Icon */}
              <div className="flex-shrink-0 h-12 w-12 p-2 bg-gray-800 text-blue-500 flex justify-center items-center rounded-full shadow-md">
                <CheckCircle2 size={24} />
              </div>

              {/* Text */}
              <div className="ml-4">
                <h5 className="text-xl font-semibold text-white mb-1">{item.title}</h5>
                <p className="text-gray-400 text-md">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workflow;
