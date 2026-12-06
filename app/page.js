"use client";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import AboutMe from "./components/AboutMe";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";

export default function Home() {
  /**Pass it to all components as Props */
  const [isDarkMode, setIsDarkMode] = useState(false);

  /**Set dark mode based on system preferance. If no saved theme, checks whether OS prefers dark mode */
  useEffect(() => {
      if (localStorage.theme === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)){
        setIsDarkMode(true);
      } else {
        setIsDarkMode(false);
      }
  }, [])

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
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}/>
      <Header isDarkMode={isDarkMode}/>
      <AboutMe isDarkMode={isDarkMode}/>
      <Portfolio isDarkMode={isDarkMode}/>
      <Contact isDarkMode={isDarkMode}/>
      <Footer isDarkMode={isDarkMode}/>
    </>
  );
}
