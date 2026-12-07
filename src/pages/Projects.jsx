import ProjectCard from "../components/ProjectCard";
import { motion } from "framer-motion";

function Projects() {
  return (
    <div>
      <div className="bg-[url(/src/assets/backgroundimages/background6.jpg)] bg-no-repeat bg-cover bg-center min-h-110 p-6 md:px-8 md:pt-12">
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
          Our Projects
        </motion.h1>
        <ProjectCard />
      </div>
      <div className="bg-[url(/src/assets/backgroundimages/background3.jpg)] w-full h-30 bg-center bg-cover"></div>
    </div>
  );
}

export default Projects;
