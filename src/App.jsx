import React from "react";
import { GiLovers } from "react-icons/gi";
import img1 from "./assets/1l.jpg";
import img2 from "./assets/2g.jpg";
import img3 from "./assets/2p.jpg";
import img4 from "./assets/line.png";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between text-white bg-gradient-to-tr from-pink-100 via-pink-200 to-blue-200">
      {/* Mobile Screen Container */}
      <div className="w-full h-screen max-w-sm  px-4 py-4 flex flex-col gap-10">
        {/* Navbar */}
        <nav className="flex items-center justify-between border-b border-pink-500 pb-2">
          <GiLovers size={28} className="text-pink-500" />
          <div className="text-right">
            <h4 className="text-sm text-pink-500 font-semibold">
              Anjli Dwivedi, Indore
            </h4>
            <h4 className="text-xs font-semibold text-blue-500">
              +91 7879945279
            </h4>
          </div>
        </nav>

        <div className="flex flex-col items-center justify-center gap-12">
          {/* Center Image */}
          <div className="flex justify-center my-6">
            <img
              src={img1}
              alt="Anjali"
              className="w-40 h-40 rounded-full object-cover border-4 border-pink-500"
            />
          </div>

          {/* Text Section */}
          <div className="flex flex-col items-center gap-6">
            <div className="text-center">
              <h1 className="text-xl font-bold text-pink-500">
                Made For Each Other
              </h1>
              <h2 className="text-sm text-blue-500">Perfect Match</h2>
            </div>

            {/* Couple Images */}
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-md overflow-hidden">
                <img
                  src={img2}
                  alt="Partner 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-24 h-24 rounded-md overflow-hidden">
                <img
                  src={img3}
                  alt="Partner 1"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* End Text */}
          <h1 className="text-xl font-bold text-pink-400 mt-10">
            Two souls, one heart… ❤️
          </h1>
        </div>
      </div>
      <div className="w-full max-w-sm px-4 py-2 mb-10">
        <h2 className="text-pink-600 font-semibold text-center text-xl mb-16">
          Connected Persons
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <h3>ANJALI DWIVEDI</h3>
          <h3>SUHANI PATIDAR </h3>
          <h3>DEEPRAJ PATEL</h3>
        </div>
      </div>
    </div>
  );
};

export default App;
