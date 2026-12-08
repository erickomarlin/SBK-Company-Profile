import coverImageRiverPadel from "../assets/coverimages/riverpadel.JPG";
import coverImageJungleTennis from "../assets/coverimages/jungletennis.JPG";
import coverImageStudio from "../assets/coverimages/studio.jpeg";
import coverImageIca from "../assets/coverimages/ica.jpeg";
import coverImageRestoSuma from "../assets/coverimages/restosuma.jpg";
import coverImageRumahSenayan from "../assets/coverimages/rumahsenayan.JPG";
import coverImagePilatesSenayan from "../assets/coverimages/pilatessenayan.JPG";
import coverImageAvenzel from "../assets/coverimages/avenzel.JPG";
import coverImageMallBandaraCity from "../assets/coverimages/mallbandaracity.JPG";
import coverImageKantinRamp from "../assets/coverimages/kantinramp.jpeg";
import coverImagePadelHajiNawi from "../assets/coverimages/padelhajinawi.JPG";
import coverImageBioskopJatiAsih from "../assets/coverimages/bioskopjatiasih.JPG";
import coverImageRsiaBinaMedika from "../assets/coverimages/rsiabinamedika.JPG";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function ProjectCard() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => setSelectedProject(project);
  const closeModal = () => setSelectedProject(null);

  // Automatically import all images in the riverpadel folder
  const riverPadelModules = import.meta.glob(
    "../assets/projectimages/riverpadel/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const riverPadelImages = Object.entries(riverPadelModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the jungletennis folder
  const jungleTennisModules = import.meta.glob(
    "../assets/projectimages/jungletennis/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const jungleTennisImages = Object.entries(jungleTennisModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the studio folder
  const studioModules = import.meta.glob(
    "../assets/projectimages/studio/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const studioImages = Object.entries(studioModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the ica folder
  const icaModules = import.meta.glob(
    "../assets/projectimages/ica/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const icaImages = Object.entries(icaModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the restosuma folder
  const restoSumaModules = import.meta.glob(
    "../assets/projectimages/restosuma/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const restoSumaImages = Object.entries(restoSumaModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the rumahsenayan folder
  const rumahSenayanModules = import.meta.glob(
    "../assets/projectimages/rumahsenayan/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const rumahSenayanImages = Object.entries(rumahSenayanModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the pilatessenayan folder
  const pilatesSenayanModules = import.meta.glob(
    "../assets/projectimages/pilatessenayan/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const pilatesSenayanImages = Object.entries(pilatesSenayanModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the avenzel folder
  const avenzelModules = import.meta.glob(
    "../assets/projectimages/office&avenzelhotel/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const avenzelImages = Object.entries(avenzelModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the mallbandaracity folder
  const mallBandaraCityModules = import.meta.glob(
    "../assets/projectimages/mallbandaracity/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const mallBandaraCityImages = Object.entries(mallBandaraCityModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the kantinramp folder
  const kantinRampModules = import.meta.glob(
    "../assets/projectimages/kantinramp/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const kantinRampImages = Object.entries(kantinRampModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the padelhajinawi folder
  const padelHajiNawiModules = import.meta.glob(
    "../assets/projectimages/padelhajinawi/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const padelHajiNawiImages = Object.entries(padelHajiNawiModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the bioskopjatiasih folder
  const bioskopJatiAsihModules = import.meta.glob(
    "../assets/projectimages/bioskopjatiasih/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const bioskopJatiAsihImages = Object.entries(bioskopJatiAsihModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  // Automatically import all images in the rsiabinamedika folder
  const rsiaBinaMedikaModules = import.meta.glob(
    "../assets/projectimages/rsiabinamedika/*.{jpeg,jpg,png,JPG,JPEG}",
    { eager: true, import: "default" },
  );
  // Convert the object into a sorted array (1.jpeg, 2.jpeg, ... 22.jpeg)
  const rsiaBinaMedikaImages = Object.entries(rsiaBinaMedikaModules)
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, { numeric: true }),
    )
    .map(([, src]) => src);

  const projectList = [
    {
      id: 1,
      name: "River Padel",
      year: "2024-2025",
      coverImg: coverImageRiverPadel,
      images: riverPadelImages,
    },
    {
      id: 2,
      name: "Jungle Tennis",
      year: "2023-2024",
      coverImg: coverImageJungleTennis,
      images: jungleTennisImages,
    },
    {
      id: 3,
      name: "Studio Jungle Tennis",
      year: "2024-2025",
      coverImg: coverImageStudio,
      images: studioImages,
    },
    {
      id: 4,
      name: "Perbaikan Atap ICA",
      year: "2024",
      coverImg: coverImageIca,
      images: icaImages,
    },
    {
      id: 5,
      name: "Resto Suma Blok M",
      year: "2025-2026",
      coverImg: coverImageRestoSuma,
      images: restoSumaImages,
    },
    {
      id: 6,
      name: "Rumah Senayan Residence",
      year: "2018-2026",
      coverImg: coverImageRumahSenayan,
      images: rumahSenayanImages,
    },
    {
      id: 7,
      name: "Pilates Senayan",
      year: "2023-2024",
      coverImg: coverImagePilatesSenayan,
      images: pilatesSenayanImages,
    },
    {
      id: 8,
      name: "Office & Avenzel Hotel",
      year: "-",
      coverImg: coverImageAvenzel,
      images: avenzelImages,
    },
    {
      id: 9,
      name: "Mall Bandara City",
      year: "-",
      coverImg: coverImageMallBandaraCity,
      images: mallBandaraCityImages,
    },
    {
      id: 10,
      name: "Kantin Ramp",
      year: "2024-2025",
      coverImg: coverImageKantinRamp,
      images: kantinRampImages,
    },
    {
      id: 11,
      name: "Padel Haji Nawi",
      year: "2024-2025",
      coverImg: coverImagePadelHajiNawi,
      images: padelHajiNawiImages,
    },
    {
      id: 12,
      name: "Bioskop Jati Asih",
      year: "-",
      coverImg: coverImageBioskopJatiAsih,
      images: bioskopJatiAsihImages,
    },
    {
      id: 13,
      name: "RSIA Bina Medika",
      year: "2019-2020",
      coverImg: coverImageRsiaBinaMedika,
      images: rsiaBinaMedikaImages,
    },
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 75,
        damping: 5,
        delay: 0.2,
      }}
      className="w-90  mx-auto pb-10 md:grid md:grid-cols-2 md:gap-10 md:w-180 lg:grid-cols-3 lg:w-full "
    >
      {projectList.map((i) => (
        <div
          key={i.id}
          className="mt-20  bg-main rounded-lg pb-4  shadow-2xl transition-all hover:scale-105 active:scale-100 hover:cursor-pointer"
          onClick={() => openModal(i)}
        >
          <img
            src={i.coverImg}
            alt={i.name}
            className="w-100 h-70 mx-auto rounded-t-lg lg:w-200 lg:h-80"
          />
          <div className="flex mt-4 text-white">
            <p className="font-semibold text-lg px-4 text-left">{i.name}</p>
            <p
              className="text-sm italic ml-auto px-4 pt-2
            "
            >
              {i.year}
            </p>
          </div>
        </div>
      ))}

      {/* conditional modal render */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={handleBackdropClick}
        >
          <div className="relative max-w-5xl w-full bg-gray-100 rounded-md p-6">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-accent transition-all border rounded-full w-7 h-7 hover:text-black hover:scale-110 active:scale-100 text-xl font-bold"
            >
              X
            </button>
            <h2 className="text-2xl font-bold mb-2 text-accent">
              {selectedProject.name}
            </h2>
            <p className="text-sm italic text-gray-400 mb-4">
              {selectedProject.year}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-h-150 px-5 overflow-y-scroll">
              {selectedProject.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${selectedProject.name} ${index + 1}`}
                  className="projectImages"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default ProjectCard;
