import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// 🖼 Default Images
import she1 from "../assets/images/SecureYouth.jpg";
import she2 from "../assets/images/SheSafety.webp";
import she3 from "../assets/images/ShuttleSafety.webp";
import she4 from "../assets/images/Womens.webp";
import she6 from "../assets/images/bus.webp";
import she5 from "../assets/images/SHE5.webp";


// 📦 Plans Data
const plans = [
  {
    img: she1,
    title: "Secure Youth Initiative",
    desc: "Empowering young women through digital safety awareness and leadership programs.",
    align: "left",
  },
  {
    img: she2,
    title: "Leadership in Women Safety",
    desc: "Actively involved in launching and expanding the SHE Shuttle for women’s safety in Hyderabad",
    align: "right",
  },
  {
    img: she3,
    title: "Safety in Industrial Zones",
    desc: "Led the launch of the 4th SHE Shuttle in Pharma & Manufacturing zones like Jeedimetla and Balanagar.",
    align: "left",
  },
  {
    img: she4,
    title: "Building a Safe Ecosystem",
    desc: "Encouraging women to take leadership roles in corporate and social sectors.",
    align: "right",
  },
  {
    img: she5,
    title: "Corporate Collaboration",
    desc: "Partnered with Vestro Solvents and local authorities to drive the SHE Shuttle initiative.",
    align: "left",
  },
  {
    img: she6,
    title: "Women Empowerment Vision",
    desc: "Strives to boost women’s confidence and workforce participation through safe transport.",
    align: "right",
  },

];

const Womens = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-white py-10 flex flex-col items-center relative">
      {/* Heading */}
      <div className="max-w-3xl text-center mb-0">
        <h2 className="text-3xl md:text-4xl font-extrabold font-serif italic text-gray-900 mb-3">
          Women Empowerment Programs
        </h2>
        <p className="text-gray-600 text-base md:text-lg font-medium">
          Explore impactful initiatives designed to promote women’s safety,
          growth, and leadership.
        </p>
      </div>

      {/* Scroll Container */}
      <div className="relative w-full max-w-8xl h-[700vh]">
        {plans.map((plan, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={index}
              className="sticky top-0 h-screen flex items-center justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 100, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.5 }}
                className="absolute w-full flex justify-center px-4 sm:px-6 md:px-12"
              >
                {/* Card */}
                <motion.div
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
                  }}
                  className="w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl flex flex-col overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-indigo-200"
                >
                  {/* Text Section */}
                  <div className="w-full md:w-2/3 px-4 sm:px-6 md:px-6 py-6 sm:py-0 md:py-10 flex flex-col justify-center">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 mb-3 sm:mb-0">
                      {plan.title}
                    </h3>
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                      {plan.desc}
                    </p>
                  </div>

                  {/* Image Section */}
                  <div className="w-full md:w-[130%] flex items-center xl:-ml-10 justify-center p-4 sm:p-6 bg-gray-50">
                    <div className="w-full h-64 sm:h-80 md:h-96 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={plan.img}
                        alt={plan.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Womens;
