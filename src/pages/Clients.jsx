import ClientCard from "../components/ClientCard";
import { motion } from "framer-motion";

function Clients() {
  return (
    <div>
      <div className="bg-[url(/src/assets/backgroundimages/background6.jpg)] bg-no-repeat bg-cover bg-center p-6 pb-12 md:px-8 md:pt-12">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 75,
            damping: 5,
          }}
          className="heading text-center"
        >
          Our Clients
        </motion.h1>
        <ClientCard />
      </div>
      <div className="bg-[url(/src/assets/backgroundimages/background3.jpg)] w-full h-30 bg-cover bg-center"></div>
    </div>
  );
}

export default Clients;
