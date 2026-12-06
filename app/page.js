"use client";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import AboutMe from "./components/AboutMe";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark"); /**Adds the dark className to HTML elements */
      localStorage.theme = "dark";  /**Store the theme in browser local storage */
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "";
    }
  }, [isDarkMode])

  return (
    <>
      <Navbar />
      <Header />
      <AboutMe />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  );
}
