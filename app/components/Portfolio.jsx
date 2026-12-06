import { assets, workData } from "@/assets/assets";
import { motion } from "motion/react";
import Image from "next/image";
import React from "react";

const Portfolio = ({ isDarkMode }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        id="portfolio"
        className="w-full scroll-mt-20 px-[12%] py-10 flex flex-col items-center"
      >
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-2 font-Ovo"
        >
          My portfolio
        </motion.h1>
        <motion.h3
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-5 font-Ovo text-4xl text-center"
        >
          My latest work
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 font-Ovo"
        >
          Welcome to my portfolio. Explore a collection of projects showcasing
          my expertise in Full-stack Development, Machine Learning and AI
          Engineering.
        </motion.p>

        <ul className="mt-5 mb-3 sm:flex sl:flex-row sm:gap-2 grid grid-cols-2 gap-5">
          <li className="w-40 text-center font-Ovo border border-black rounded-full text-sm py-2 px-5 dark:border-white">
            Web development
          </li>
          <li className="w-40 text-center font-Ovo border border-black rounded-full text-sm py-2 px-5 dark:border-white">
            Machine learning
          </li>
          <li className="w-40 text-center font-Ovo border border-black rounded-full text-sm py-2 px-5 dark:border-white">
            AI Engineering
          </li>
          <li className="w-40 text-center font-Ovo border border-black rounded-full text-sm py-2 px-5 dark:border-white">
            APIs
          </li>
        </ul>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="grid w-full grid-cols-2 md:grid-cols-4 my-10 gap-5 dark:text-black"
        >
          {workData.map((project, index) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              key={index}
              className="aspect-square bg-no-repeat bg-cover bg-center
            rounded-lg relative cursor-pointer group"
              style={{ backgroundImage: `url(${project.bgImage})` }}
            >
              <div
                className="absolute bottom-5 left-1/2 -translate-x-1/2
              bg-white w-9/12 rounded-md py-3 px-5 flex items-center
              justify-between group-hover:bottom-7 transition-all dark:bg-gray-800"
              >
                <div className="min-w-0 items-center">
                  <h2 className="font-semibold dark:text-white/80">
                    {project.title}
                  </h2>
                  <p className="text-sm text-gray-700 dark:text-white/80">
                    {project.description}
                  </p>
                </div>
                <div
                  className="border rounded-full border-black w-9 aspect-square flex items-center justify-center
                shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition dark:bg-gray-100"
                >
                  <Image
                    src={assets.send_icon}
                    alt="send icon"
                    className="w-5"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          href=""
          className="w-max flex items-center justify-center gap-2 text-gray-700
        border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto
        my-20 hover:bg-gray-200 duration-500 dark:text-white dark:border-white dark:hover:bg-dark-hover"
        >
          Show more
          <Image
            src={
              isDarkMode
                ? assets.right_arrow_bold_dark
                : assets.right_arrow_bold
            }
            alt="Right arrow"
            className="w-4"
          />
        </motion.a>
      </motion.div>
    </>
  );
};

export default Portfolio;
