import generalContractorImage from "../assets/generalcontractor.jpeg";
import designAndBuildImage from "../assets/designandbuild.jpg";
import { motion } from "framer-motion";

function ServiceCard() {
  const service = [
    {
      id: 1,
      name: "General Contractor",
      src: generalContractorImage,
      alt: "General Contractor",
      description:
        "Deliver your masterpiece design from the beginning of piling works until fully-functioning building",
    },
    {
      id: 2,
      name: "Design & Build",
      src: designAndBuildImage,
      alt: "Design And Build",
      description:
        "Meet our designer, we design your dream building by applying low maintenance, high durability, and efficient cost principle",
    },
  ];
  return (
    <div className="w-50 text-center mx-auto  md:grid md:grid-cols-2 md:w-3/5 md:gap-20 md:mb-20">
      {service.map((i) => (
        <div className="mt-12">
          <motion.img
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 75,
              damping: 5,
              delay: 0.2,
            }}
            key={i.id}
            src={i.src}
            alt={i.alt}
            className="w-30 mx-auto rounded-xl h-50 md:w-40 md:h-60 lg:w-50 lg:h-70"
          ></motion.img>
          <motion.p
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 75,
              damping: 8,
              delay: 0.5,
            }}
            className="font-bold mt-2 text-lg md:mt-4 lg:mt-6"
          >
            {i.name}
          </motion.p>
          <motion.p
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 75,
              damping: 8,
              delay: 0.9,
            }}
            className="italic text-md text-justify"
          >
            {i.description}
          </motion.p>
        </div>
      ))}
    </div>
  );
}

export default ServiceCard;
