import Explore from "../components/Explore";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="bg-[url(/src/assets/backgroundimages/background1-sketch.jpg)] bg-no-repeat  bg-contain bg-center lg:bg-cover p-6 pt-8 flex flex-col justify-start items-start min-h-screen md:px-10 ">
      <motion.h1
        className="text-accent mx-auto text-4xl lg:font-bold lg:text-7xl lg:mt-55"
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 75,
          damping: 10,
        }}
      >
        Semesta Building
      </motion.h1>
      <motion.h1
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 75,
          damping: 10,
          delay: 0.2,
        }}
        className="text-main mx-auto text-4xl  lg:font-bold lg:text-7xl"
      >
        Konstruksi
      </motion.h1>
      <motion.h3
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 75,
          damping: 10,
          delay: 0.6,
        }}
        className="mx-auto text-md text-center text-white font-semibold bg-accent mt-2 rounded-full py-1 lg:pl-4 lg:px-4 px-2"
      >
        Your Trusted Building Solution
      </motion.h3>
      <Explore />
    </div>
  );
}

export default Home;
