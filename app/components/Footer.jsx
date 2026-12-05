import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <div className="mt-20">
      <div className="text-center">
        <Image src={assets.logo} alt="" className="w-36 mx-auto mb-2" />
      </div>

      <div className="w-full grid grid-cols-1 gap-7 md:grid-cols-2 sm:flex items-center justify-center md:gap-20">
        <a
          href="https://www.linkedin.com/in/tadiwa-chigwikwi"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="flex items-center gap-2">
            <Image src={assets.linkedin_icon} alt="" className="w-6" />
            www.linkedin.com/in/tadiwa-chigwikwi
          </div>
        </a>
        <a href="mailto:tchigwikwi@gmail.com">
          <div className="flex items-center gap-2">
            <Image src={assets.mail_icon} alt="" className="w-6" />
            tchigwikwi@gmail.com
          </div>
        </a>
        <a href="https://www.github.com/piedpiper97">
          <div className="flex items-center gap-2">
            <Image src={assets.github_icon} alt="" className="w-6" />
            www.github.com/piedpiper97
          </div>
        </a>
        <p>© 2026 Tadiwa Chigwikwi. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
