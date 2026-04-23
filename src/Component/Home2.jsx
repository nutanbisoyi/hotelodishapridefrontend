//
import { useNavigate } from "react-router-dom";
import image2 from "./poster 2.jpg";
import hop1st from './hop1stimg.jpeg';

const Home2 = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen w-full flex flex-col justify-center items-center bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: `url(${image2})` }}
    >
      {/* Gradient Overlay with local hop2 image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to bottom right, rgba(0,0,0,0.8), rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${hop1st})`
        }}
      ></div>

      {/* Content */}
      <div className="relative flex flex-col items-center animate-fadeIn">
        {/* Glowing Circle SVG */}
        <div className="animate-float">
          <svg viewBox="0 0 320 320" width="400" height="400">
            <defs>
              <path id="topArc" d="M 20,160 A 140,140 0 0,1 300,160" />
              <path id="bottomArc" d="M 40,185 A 120,120 0 0,0 280,185" />
              <clipPath id="clip">
                <circle cx="160" cy="160" r="115" />
              </clipPath>
            </defs>

            <image
              href={image2}
              x="0"
              y="0"
              width="320"
              height="320"
              clipPath="url(#clip)"
              preserveAspectRatio="xMidYMid slice"
            />

            <circle
              cx="160"
              cy="160"
              r="135"
              fill="none"
              stroke="url(#grad)"
              strokeWidth="3"
              className="animate-spin-slow"
            />

            <text
              fill="#fff"
              fontSize="20"
              fontWeight="600"
              letterSpacing="2"
              style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.9))" }}
            >
              <textPath href="#topArc" startOffset="50%" textAnchor="middle">
                WELCOME TO HOTEL ODISHA PRIDE
              </textPath>
            </text>

            <text
              fill="#ddd"
              fontSize="12"
              letterSpacing="2"
              style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.9))" }}
            >
              <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
                Culture • Tradition • Luxury
              </textPath>
            </text>
          </svg>
        </div>

        {/* Title & Button */}
        <h1 className="text-white text-3xl md:text-4xl font-bold mt-6 tracking-wide">
          Hotel Odisha Pride
        </h1>
        <p className="text-gray-300 text-sm mt-2">
          Experience Elegance & Tradition
        </p>
        <button
          onClick={() => navigate("/Contact")}
          className="mt-8 px-10 py-3 bg-gradient-to-r from-red-400 via-red-500 to-red-600 text-white font-semibold rounded-full shadow-xl hover:scale-110 hover:shadow-red-400/60 active:scale-95 transition-all duration-300"
        >
          Get Started
        </button>
      </div>

      {/* Animations */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 1.2s ease-in-out;
          }
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
          .animate-spin-slow {
            animation: spin 12s linear infinite;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes float {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Home2;