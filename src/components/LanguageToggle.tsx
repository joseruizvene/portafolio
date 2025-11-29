import React, { useEffect, useState } from "react";

export default function LanguageToggle() {
  const [currentLang, setCurrentLang] = useState("es");

  useEffect(() => {
    if (window.location.pathname.startsWith("/en")) {
      setCurrentLang("en");
    } else {
      setCurrentLang("es");
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = currentLang === "es" ? "en" : "es";
    const currentPath = window.location.pathname;
    const hash = window.location.hash;

    let newPath;
    if (newLang === "en") {
      // Switch to English: /path -> /en/path
      if (currentPath === "/") {
        newPath = "/en";
      } else if (currentPath === "/projects") {
        newPath = "/en/projects";
      } else {
        newPath = `/en${currentPath}`;
      }
    } else {
      // Switch to Spanish: /en/path -> /path
      if (currentPath === "/en") {
        newPath = "/";
      } else if (currentPath === "/en/projects") {
        newPath = "/projects";
      } else {
        newPath = currentPath.replace(/^\/en/, "") || "/";
      }
    }

    window.location.href = newPath + hash;
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center justify-center p-2 rounded-lg hover:bg-white/10 transition-smooth"
      aria-label={currentLang === "es" ? "Cambiar a Inglés" : "Switch to Spanish"}
      title={currentLang === "es" ? "Cambiar a Inglés" : "Switch to Spanish"}
    >
      {currentLang === "es" ? (
        // Venezuela Flag (ES)
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 36 36"
          className="size-6"
        >
          <path fill="#FBD116" d="M0 0h36v12H0z" />
          <path fill="#00247D" d="M0 12h36v12H0z" />
          <path fill="#CF142B" d="M0 24h36v12H0z" />
          <g fill="#FFF">
            <circle cx="18" cy="17" r="1" />
            <circle cx="14" cy="16" r="1" />
            <circle cx="22" cy="16" r="1" />
            <circle cx="11" cy="14" r="1" />
            <circle cx="25" cy="14" r="1" />
            <circle cx="9" cy="11" r="1" />
            <circle cx="27" cy="11" r="1" />
            <circle cx="18" cy="10" r="1" />
          </g>
        </svg>
      ) : (
        // USA Flag (EN)
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 36 36"
          className="size-6"
        >
          <path fill="#B22234" d="M0 0h36v36H0z" />
          <path fill="#FFF" d="M0 3.5h36v3.5H0zM0 10.5h36v3.5H0zM0 17.5h36v3.5H0zM0 24.5h36v3.5H0zM0 31.5h36v3.5H0z" />
          <path fill="#3C3B6E" d="M0 0h18v19H0z" />
          <g fill="#FFF">
            <path d="M2.5 2l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM8.5 2l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM14.5 2l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM5.5 5l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM11.5 5l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM2.5 8l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM8.5 8l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM14.5 8l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM5.5 11l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM11.5 11l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM2.5 14l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM8.5 14l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1zM14.5 14l.5 1.5h1.5l-1 1 .5 1.5-1.5-1-1.5 1 .5-1.5-1-1 1.5-1z" />
          </g>
        </svg>
      )}
    </button>
  );
}
