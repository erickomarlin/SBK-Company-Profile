import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Explore() {
  const navigate = useNavigate();
  return (
    <div>
      <motion.button
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 75,
          damping: 10,
          delay: 1,
        }}
        className="fixed bottom-15 left-1/2
-translate-x-1/2 text-center w-60 py-2 bg-secondarymain text-white text-xl rounded-full hover:cursor-pointer hover:transition-all hover:scale-105 active:scale-100 hover:text-gray-300"
        onClick={() => navigate("/about")}
      >
        Explore More
      </motion.button>
    </div>
  );
}

export default Explore;
