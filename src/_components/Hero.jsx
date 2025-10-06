import React from "react";

const Hero = () => {
  return (
    <section className="bg-pink-200 mt-0">
      <div className="flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 md:px-12 lg:px-20 py-12 md:py-20 max-w-7xl mx-auto">
        {/* LEFT SIDE — TEXT CONTENT */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-tight text-gray-800">
            Your Resume <br />
            <span className="text-red-500 underline decoration-4">
              Deserves A Yes Let's{" "}
            </span>{" "}
            <br />
            Make It Happen
          </h1>

          <p className="mt-6 text-gray-700 text-sm sm:text-base sm:text-amber-50 max-w-md mx-auto md:mx-0">
            If your resume isn't getting responses, it's time for an upgrade.
            Get an ATS-optimized resume crafted by HR experts to help you land
            more interviews.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <button
              className="bg-white text-red-500 font-semibold py-3 px-8 rounded-full transition-all duration-300"
              style={{ boxShadow: "0 0 15px 4px rgba(239, 68, 68, 0.5)" }}
            >
              RESUME PACKAGES
            </button>
            <button className="font-semibold bg-red-500 py-3 px-8 rounded-full border-2 border-red-500 text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300">
              CONTACT US
            </button>
          </div>
        </div>

        {/* RIGHT SIDE — IMAGE */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end">
          <img
            src="/new.png"
            alt="Resume illustration"
            className="w-64 sm:w-80 md:w-[400px] lg:w-[500px] h-[300px] object-contain drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;