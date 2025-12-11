import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20 px-4">
      {/* Title */}
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide font-extrabold text-white">
        VCode build tools
        <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-transparent bg-clip-text">
          {" "}
          for developers
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mt-8 lg:mt-10 text-lg text-center text-gray-400 max-w-4xl">
        Empower your creativity and bring your VC app ideas to life with our
        intuitive development tools. Get started today and turn your imagination
        into immersive reality!
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center my-8 sm:my-10">
        <a
          href="#"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 mx-2 rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
        >
          Start for free
        </a>
        <a
          href="#"
          className="py-3 px-6 mx-2 rounded-lg border border-gray-600 text-gray-300 hover:text-white hover:border-white transition-colors duration-300 mt-4 sm:mt-0"
        >
          Documentation
        </a>
      </div>

      {/* Videos */}
      <div className="flex flex-col lg:flex-row mt-10 justify-center items-center gap-6">
        <video
          autoPlay
          loop
          muted
          className="rounded-xl w-full lg:w-1/2 border border-indigo-500 shadow-xl shadow-indigo-400"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video
          autoPlay
          loop
          muted
          className="rounded-xl w-full lg:w-1/2 border border-indigo-500 shadow-xl shadow-indigo-400"
        >
          <source src={video2} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
