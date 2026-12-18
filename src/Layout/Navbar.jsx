import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import aik from "../assets/anik.jpg";

const menuItems = [
  { name: "HOME", path: "/", dropdown: false },
  { name: "TEAM", path: "/teams", dropdown: true },
  {
    name: "SERVICES",
    path: "/#services",
    dropdown: true,
    subItems: [
      { name: "Gynaecology", path: "/gynaecology", hasPlus: true },
      { name: "Obstetrics", path: "/Obs", hasPlus: true },
      { name: "Laparoscopic Surgeries", path: "/LS", hasPlus: true },
      { name: "IVF Center", path: "/ivfcenter", hasPlus: false },
       { name: "Pediatrics", path: "/pediat", hasPlus: true },
     
    ],
  },
  { name: "GALLERY", path: "/#gallery", dropdown: true },
  { name: "ABOUT US", path: "/about", dropdown: true },
  { name: "CONTACT", path: "/contact", dropdown: false },
];
    
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHashLink = (path) => path.includes("#");

  return (
    <header className="w-full bg-white font-sans sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#3A4754] text-white">
        <div className="mx-auto flex items-center justify-between px-4 py-2 sm:px-6 lg:px-10">
          <a
            href="tel:+919660760713"
            className="flex gap-2 text-xs font-bold sm:text-sm text-white hover:text-gray-200 transition"
          >
            <span className="text-white/80">☎</span>
            +91-9660760713 / 9521207070
          </a>

          <div className="hidden items-center gap-2 text-sm font-bold sm:flex text-white">
            <span className="text-white/80">✉</span>
            <a href="mailto:ivf@anikhealthcare.com" className="hover:underline">
              ivf@anikhealthcare.com
            </a>

            <span className="text-white/40">|</span>

            <a
              href="https://www.anikhealthcare.com"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              www.anikhealthcare.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gray-200 sm:h-[70px] sm:w-[98px]">
              <img
                className="text-3xl font-bold text-[#1e293b] sm:text-[38px] object-cover rounded-full"
                src={aik}
                alt="anikivf"
              />
            </div>

            <div className="border-l border-gray-200 pl-3">
              <h1 className="font-serif text-lg font-bold leading-tight text-[#1e293b] sm:text-2xl lg:text-[28px]">
                Dr. Gunjan Agarwal
              </h1>

              <h2 className="font-serif text-sm font-bold text-[#334155] sm:text-lg lg:text-[21px]">
                &amp; IVF Center
              </h2>
            </div>
          </Link>

    {/* Desktop Menu */}
<nav className="hidden lg:block">
  <ul className="flex items-center">
    {menuItems.map((item) => (
      <li key={item.name} className="relative group">
        
        {/* Main Nav Button */}
        {item.subItems ? (
          <div className="flex h-12 items-center justify-center gap-1.5 px-5 text-sm font-bold tracking-wide text-[#334155] cursor-pointer group-hover:bg-[#374C5A] group-hover:text-white transition">
            <span>{item.name}</span>
            <span className="text-base group-hover:hidden">+</span>
            <span className="text-base hidden group-hover:inline">-</span>
          </div>
        ) : item.path.includes("#") ? (
          <a
            href={item.path}
            className="flex h-12 items-center justify-center gap-1.5 px-5 text-sm font-bold tracking-wide text-[#334155] hover:bg-gray-100 hover:text-[#1e293b] transition"
          >
            {item.name}
            {item.dropdown && <span>+</span>}
          </a>
        ) : (
          <NavLink
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex h-12 items-center justify-center gap-1.5 px-5 text-sm font-bold tracking-wide transition ${
                isActive
                  ? "bg-[#374C5A] text-white"
                  : "text-[#334155] hover:bg-gray-100 hover:text-[#1e293b]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {item.name}
                {item.dropdown && (
                  <span className={isActive ? "text-white" : "text-[#334155]"}>
                    +
                  </span>
                )}
              </>
            )}
          </NavLink>
        )}

        {/* #374C5A THEMED DROPDOWN (Shown on Hover) */}
        {item.subItems && (
          <div className="absolute top-full left-0 w-64 bg-[#374C5A] border-t border-[#465d6e] shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <ul className="flex flex-col">
              {item.subItems.map((sub, idx) => (
                <li key={idx} className="border-b border-[#445b6c] last:border-b-0">
                  <a
                    href={sub.path}
                    className="flex items-center justify-between px-5 py-3.5 text-[14px] font-semibold text-white/95 hover:bg-[#2c3d4a] hover:text-white transition"
                  >
                    <span>{sub.name}</span>
                    {sub.hasPlus && (
                      <span className="text-white/70 text-sm font-bold">+</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

      </li>
    ))}
  </ul>
</nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-md bg-[##3A4754] text-2xl font-bold text-white lg:hidden"
          >
            {menuOpen ? "✕" : "⋮"}
          </button>
        </div>

       {/* Mobile Menu Dropdown */}
{menuOpen && (
  <nav className="border-t border-gray-200 bg-white shadow-lg lg:hidden">
    {menuItems.map((item) => (
      <div key={item.name} className="border-b border-gray-100">
        <a
          href={item.path}
          onClick={() => !item.subItems && setMenuOpen(false)}
          className="flex min-h-12 items-center justify-between px-5 text-sm font-bold text-[#334C5F] hover:bg-gray-50"
        >
          {item.name}
          {item.dropdown && <span>+</span>}
        </a>

        {/* Mobile Submenu List */}
{item.subItems && (
  <div className="bg-[#374C5A]">
    {item.subItems.map((sub, sIdx) => (
      <a
        key={sIdx}
        href={sub.path}
        onClick={() => setMenuOpen(false)}
        className="flex items-center justify-between px-7 py-3 border-b border-[#445b6c] last:border-b-0 text-[13px] font-semibold text-white/90 hover:bg-[#2c3d4a] hover:text-white transition"
      >
        <span>{sub.name}</span>
        {sub.hasPlus && <span className="text-white/70 font-bold">+</span>}
      </a>
    ))}
  </div>
)}
      </div>
    ))}
  </nav>
)}
      </div>
    </header>
  );
};

export default Navbar;