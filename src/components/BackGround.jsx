import React from "react";
import { motion } from "framer-motion";
import Spline from "@splinetool/react-spline";
const BackGround = () => {
  return (
    <section className="h-screen bg-gradient-to-b from-violet-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between lg:px">
      <div>
        <motion.h1
          style={{
            marginLeft: "200px",
          }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.3,
            duration: 1.5,
          }}
          className="text-5xl md:text-7x1 lg:text-8xl font-bold z-10 mb-6"
        >
          Carrer Guidance <br /> At its finest
        </motion.h1>
        <motion.p
          style={{ marginLeft: "200px", width: "600px", marginTop: "-70px" }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 80 }}
          transition={{
            type: "spring",
            stiffness: 40,
            dumping: 25,
            delay: 1.8,
            duration: 1.5,
          }}
          className="text-x1 md:text-1x1 lg:text-2x1 text-purple-200 max-w-2x1"
        >
          Whether you're exploring your options or narrowing down your final
          choices, our platform helps students discover colleges that align with
          their academic goals, interests, and budget. With intelligent search
          filters, real-time data, and a personalized recommendation engine,
          students can compare institutions, explore campus life, and stay
          informed about application deadlines—all in one place.
        </motion.p>
      </div>
      <Spline scene="https://prod.spline.design/rACLJCj5ve9M0ZxF/scene.splinecode" />
    </section>
  );
};

export default BackGround;
