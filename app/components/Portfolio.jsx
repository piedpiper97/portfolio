import { assets, workData } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Portfolio = ({ isDarkMode }) => {
  return (
    <>
      <div
        id="portfolio"
        className="w-full scroll-mt-20 px-[12%] py-10 flex flex-col items-center"
      >
        <h1 className="mb-2 font-Ovo">My portfolio</h1>
        <h3 className="mb-5 font-Ovo text-4xl text-center">My latest work</h3>

        <ul className="mt-5 mb-3 sm:flex sl:flex-row sm:gap-2 grid grid-cols-2 gap-5">
          <li className="w-40 text-center font-Ovo border border-black rounded-full text-sm py-2 px-5">
            Web development
          </li>
          <li className="w-40 text-center font-Ovo border border-black rounded-full text-sm py-2 px-5">
            Machine learning
          </li>
          <li className="w-40 text-center font-Ovo border border-black rounded-full text-sm py-2 px-5">
            AI Engineering
          </li>
          <li className="w-40 text-center font-Ovo border border-black rounded-full text-sm py-2 px-5">
            APIs
          </li>
        </ul>

        <div className="grid w-full grid-cols-2 md:grid-cols-4 my-10 gap-5 dark:text-black">
          {workData.map((project, index) => (
            <div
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
            </div>
          ))}
        </div>

        <a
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
        </a>
      </div>
    </>
  );
};

export default Portfolio;
