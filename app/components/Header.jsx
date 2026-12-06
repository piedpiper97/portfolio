import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Header = () => {
  return (
    <>
      <div
        id="home"
        className="w-11/12 max-w-3xl text-center mx-auto flex flex-col items-center justify-center gap-4"
      >
        <div>
          <Image
            src={assets.profile_img}
            alt=""
            className="w-32 rounded-full"
          />
        </div>
        <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo">
          Hi! I'm Tadiwa Chigwikwi
          <Image src={assets.hand_icon} alt="" className="w-6" />
        </h3>
        <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo">
          Third year BSc. Computer Science & Artificial Intelligence student at
          the University of Cape Town.
        </h1>
        <p className="max-w-2xl mx-auto font-Ovo">
          Aspiring Software Enginner with project experience in web development
          and machine learning.
        </p>
        <div className="flex sm:flex-row items-center gap-5 mt-4">
          <a
            href="#contact"
            className="w-45 h-15 text-center px-10 py-3 border border-white rounded-full bg-black text-white dark:bg-transparent"
          >
            Contact Me
          </a>

          <a
            href="/sample-resume.pdf"
            download
            className="w-45 h-15 text-center px-10 py-3 border rounded-full border-gray-500 bg-white dark:text-black"
          >
            My CV
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
