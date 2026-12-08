import { motion, useScroll, useTransform } from "framer-motion";

function About() {
  const { scrollY } = useScroll();
  const x1 = useTransform(scrollY, [0, 100], ["0vw", "-100vw"]);
  const x2 = useTransform(scrollY, [50, 200], ["0vw", "-100vw"]);
  const x3 = useTransform(scrollY, [300, 550], ["0vw", "200vw"]);
  const x4 = useTransform(scrollY, [525, 675], ["0vw", "200vw"]);
  const x5 = useTransform(scrollY, [600, 750], ["0vw", "200vw"]);
  const x6 = useTransform(scrollY, [800, 1150], ["0vw", "200vw"]);
  const x7 = useTransform(scrollY, [1050, 1200], ["0vw", "-100vw"]);
  const x8 = useTransform(scrollY, [1100, 1250], ["0vw", "-100vw"]);
  const x9 = useTransform(scrollY, [1300, 1400], ["0vw", "200vw"]);

  return (
    <div className="overflow-x-hidden">
      {/* WHO WE ARE */}
      <div className="bg-[url(/src/assets/backgroundimages/background6.jpg)] bg-no-repeat bg-cover bg-center min-h-110 px-6 pt-6 pb-12 md:px-8 md:pt-12 lg:flex lg:px-12">
        <div className="md:max-w-5xl lg:flex-2 mt-20">
          <motion.h1 style={{ x: x1 }} className="heading">
            About Us
          </motion.h1>

          <motion.h2
            style={{ x: x2 }}
            className="text-2xl text-sky-900 font-bold mt-10"
          >
            Who We Are
          </motion.h2>

          <motion.p style={{ x: x3 }} className="mt-2 text-justify md:text-lg">
            Founded in 2023 as a specialized civil and steel structure
            contractor, PT. Semesta Building Konstruksi has rapidly established
            a reputation grounded in client commitment and project excellence.{" "}
            <br />
            <br />
            Expanding from initial small-scale works, the company now delivers
            large-scale developments defined by strict timeline adherence,
            superior craftsmanship, and cost efficiency.
            <br />
            <br />
            Operating as a full-service general contractor, PT. Semesta Building
            Konstruksi provides end-to-end Design & Build solutions across
            civil, architectural, MEP (Mechanical, Electrical, & Plumbing), and
            infrastructure disciplines. Our diverse portfolio spans commercial
            offices, educational institutions, residential complexes, sports
            facilities, and industrial developments—all delivered with
            unwavering integrity and professionalism.
          </motion.p>
        </div>
        <motion.div
          style={{ x: x3 }}
          className="lg:flex-1 lg:bg-[url(/src/assets/commonbuilding.jpg)] lg:ml-12 lg:bg-cover lg:bg-no-repeat"
        ></motion.div>
      </div>

      {/* VISION AND MISSION */}
      <div
        id="vision-mission"
        className="bg-[url(/src/assets/backgroundimages/background6.jpg)] bg-no-repeat bg-cover bg-center px-6 pt-6 pb-12 lg:text-right lg:pt-18 lg:px-12 lg:flex lg:gap-8"
      >
        <motion.div
          style={{ x: x6 }}
          className="hidden lg:block lg:bg-[url(/src/assets/visionandmission.jpg)] lg:flex-1 lg:ml-12 lg:bg-cover lg:bg-no-repeat lg:bg-center"
        ></motion.div>
        <div className="lg:flex-2">
          <motion.h2
            style={{ x: x4 }}
            className="text-2xl text-sky-900 font-bold"
          >
            Vision And Mission
          </motion.h2>
          <motion.div
            style={{ x: x5 }}
            className="bg-linear-to-br from-orange-700 to-sky-900 mt-6  rounded-lg px-6 py-4 md:max-w-xl lg:ml-auto"
          >
            <h3 className="font-playfair text-white text-2xl font-bold mb-3">
              Vision
            </h3>
            <p className="text-gray-100 text-md ">
              PT. Semesta Building Konstruksi strives to be a trusted company in
              construction industry, a preferred main contractor known with
              reputation of its good quality service and high customer
              satisfaction.
            </p>
          </motion.div>
          <motion.div
            style={{ x: x6 }}
            className="bg-linear-to-br from-orange-700 to-sky-900 mt-10  rounded-lg px-6 py-4 md:max-w-xl lg:ml-auto"
          >
            <h3 className="font-playfair text-white text-2xl font-bold mb-3">
              Mission
            </h3>
            <p className="text-gray-100 text-md ">
              Continuously creating improvement in quality and safety in
              delivering the best value service for the customer while at the
              same time providing job satisfaction and career opportunities for
              the proud employees, are the priorities of the company.
            </p>
          </motion.div>
        </div>
      </div>

      {/* VALUE AND CORE */}
      <div
        id="value-core"
        className="bg-[url(/src/assets/backgroundimages/background6.jpg)] bg-no-repeat bg-cover bg-center px-6 pt-6 pb-12
         lg:pt-18 lg:px-12 lg:flex lg:gap-8"
      >
        <div>
          <motion.h2
            style={{ x: x7 }}
            className="text-2xl text-sky-900 font-bold"
          >
            Core Value
          </motion.h2>
          <div>
            <motion.div style={{ x: x8 }} className="mt-6">
              <p className="font-playfair font-bold text-2xl">
                <span className=" text-3xl text-orange-900 font-bold mr-1">
                  I
                </span>
                ntegrity
              </p>
              <p>
                Build trust with honesty, responsibility, as well as one word
                with deeds
              </p>
            </motion.div>
            <motion.div style={{ x: x9 }} className="mt-4">
              <p className="font-playfair font-bold text-2xl">
                <span className="text-3xl text-orange-900 font-bold mr-1">
                  C
                </span>
                ommitment
              </p>
              <p>
                Upholding agreed values, and take responsibility wholeheartedly
              </p>
            </motion.div>
            <motion.div className="mt-4">
              <p className="font-playfair font-bold text-2xl">
                <span className="text-3xl text-orange-900 font-bold mr-1">
                  T
                </span>
                eamwork
              </p>
              <p>
                The spirit of mutual respect and honor, to achieve the ultimate
                results
              </p>
            </motion.div>
            <motion.div className="mt-4">
              <p className="font-playfair font-bold text-2xl">
                <span className="text-3xl text-orange-900 font-bold mr-1">
                  L
                </span>
                eadership
              </p>
              <p>Guiding and motivating, to achieve the work targets</p>
            </motion.div>
            <motion.div className="mt-4">
              <p className="font-playfair font-bold text-2xl">
                <span className="text-3xl text-orange-900 font-bold mr-1">
                  C
                </span>
                ontinous Improvement
              </p>
              <p>
                To be able to see the benefits of improvement, for ourselves,
                work units and companies
              </p>
            </motion.div>
          </div>
        </div>
        <div className="hidden lg:block lg:bg-[url(/src/assets/corevalue.jpg)] lg:flex-1 lg:ml-12 lg:bg-cover lg:bg-no-repeat lg:bg-center"></div>
      </div>

      <div className="bg-[url(/src/assets/backgroundimages/background7.JPG)] w-full h-70 bg-center"></div>
    </div>
  );
}

export default About;
