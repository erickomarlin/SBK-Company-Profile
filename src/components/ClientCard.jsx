import riverPadelLogo from "../assets/clients/riverpadel.jpeg";
import jungleTennisLogo from "../assets/clients/jungletennis.webp";
import icaLogo from "../assets/clients/ICA.png";
import senresLogo from "../assets/clients/senres.png";
import baramultiLogo from "../assets/clients/baramulti.JPG";
import { motion } from "framer-motion";

function ClientCard() {
  const clientImage = [
    {
      id: 1,
      img: riverPadelLogo,
      alt: "River Padel",
    },
    {
      id: 2,
      img: jungleTennisLogo,
      alt: "Jungle Tennis",
    },
    {
      id: 3,
      img: icaLogo,
      alt: "Integrated Children Academy",
    },
    {
      id: 4,
      img: senresLogo,
      alt: "Senayan Residence",
    },
    {
      id: 5,
      img: baramultiLogo,
      alt: "Baramulti",
    },
  ];
  return (
    <div className="w-50 mx-auto md:grid md:grid-cols-2 md:gap-10 md:w-180 lg:w-230 lg:grid-cols-3">
      {clientImage.map((i) => (
        <div key={i.id} className="mt-20">
          <motion.img
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 75,
              damping: 5,
            }}
            src={i.img}
            alt={i.alt}
            className="w-50 h-50 mx-auto rounded-xl "
          ></motion.img>
        </div>
      ))}
    </div>
  );
}

export default ClientCard;
