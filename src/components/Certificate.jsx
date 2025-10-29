

  import React, { useState, useEffect, useRef } from "react";
  import { motion } from "framer-motion";
  import c1 from "../assets/Certificate/certificate.jpg";
  import c2 from "../assets/Certificate/cyberCertificate.jpg";
  import c3 from "../assets/Certificate/cyberSecuCouncil.jpg";

  const works = [c1, c2, c3];

  export default function Certificate() {
    const [scrollY, setScrollY] = useState(0);
    const divRefs = useRef([]);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    useEffect(() => {
      window.addEventListener("scroll", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }, []);

    const isOpened = (index) => {
      const divTop = divRefs.current[index]?.offsetTop || 0;
      const divHeight = divRefs.current[index]?.offsetHeight || 0;
      return (
        scrollY >= divTop - window.innerHeight / 2 &&
        scrollY <= divTop + divHeight
      );
    };

    return (
      <div className=" ">
      <div className="min-h-screen items-center overflow-y-scroll py-12">
        <h2 className="text-5xl italic font-serif font-semibold text-gray-900 mb-12 text-center">
          Certificates
        </h2>

        {works.map((img, index) => (
          <motion.div
            key={index}
            ref={(el) => (divRefs.current[index] = el)}
            initial={{ rotateX: 90, opacity: 0 }}
            animate={{
              rotateX: isOpened(index) ? 0 : 90,
              opacity: isOpened(index) ? 1 : 0,
              scale: isOpened(index) ? 1 : 0.8,

            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative w-[90%] sm:w-[80%] md:w-[70%] lg:w-[900px] h-auto bg-white shadow-xl sm:shadow-2xl border border-gray-200 rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10 md:mb-12 flex items-center justify-center mx-auto"
          >
            <img
              src={img}
              alt={`Certificate ${index + 1}`}
              className="w-full h-auto object-contain"
            />
          </motion.div>
        ))}
      </div>
      </div>
    );
  }
