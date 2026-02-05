"use client";

import Image from "next/image";
import { useState } from "react";

const Copyright = () => {
  return (
    <footer className="mt-12 text-xs text-center font-medium">
      © 2025 WhatWater By Koosmk. All Rights Reserved.
    </footer>
  );
};

// Exemples de pays avec codes et drapeaux (simplifié pour la démo)
const COUNTRIES = [
  {
    code: "CM",
    name: "Cameroun",
    dial_code: "+237",
    flag: (
      <svg
        width="24"
        height="18"
        viewBox="0 0 24 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rounded-sm overflow-hidden block"
      >
        <rect width="8" height="18" fill="#007A5E" />
        <rect x="8" width="8" height="18" fill="#CE1126" />
        <rect x="16" width="8" height="18" fill="#FCD116" />
        <path
          d="M12 7.5L12.882 10.2148H15.737L13.4275 11.8926L14.3095 14.6074L12 12.9296L9.69049 14.6074L10.5725 11.8926L8.26298 10.2148H11.118L12 7.5Z"
          fill="#FCD116"
        />
      </svg>
    ),
  },
  {
    code: "FR",
    name: "France",
    dial_code: "+33",
    flag: (
      <svg
        width="24"
        height="18"
        viewBox="0 0 24 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rounded-sm overflow-hidden block"
      >
        <rect width="8" height="18" fill="#002654" />
        <rect x="8" width="8" height="18" fill="#FFFFFF" />
        <rect x="16" width="8" height="18" fill="#CE1126" />
      </svg>
    ),
  },
  {
    code: "GA",
    name: "Gabon",
    dial_code: "+241",
    flag: (
      <svg
        width="24"
        height="18"
        viewBox="0 0 24 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rounded-sm overflow-hidden block"
      >
        <rect width="24" height="6" fill="#009E60" />
        <rect y="6" width="24" height="6" fill="#FCD116" />
        <rect y="12" width="24" height="6" fill="#3A75C4" />
      </svg>
    ),
  },
  {
    code: "US",
    name: "États-Unis",
    dial_code: "+1",
    flag: (
      <svg
        width="24"
        height="18"
        viewBox="0 0 24 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rounded-sm overflow-hidden block"
      >
        <rect width="24" height="18" fill="#B22234" />
        <rect y="1.58" width="24" height="1.58" fill="white" />
        <rect y="4.74" width="24" height="1.58" fill="white" />
        <rect y="7.9" width="24" height="1.58" fill="white" />
        <rect y="11.06" width="24" height="1.58" fill="white" />
        <rect y="14.22" width="24" height="1.58" fill="white" />
        <rect width="10" height="9.48" fill="#3C3B6E" />
      </svg>
    ),
  },
];

const Login = () => {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const selectCountry = (country: (typeof COUNTRIES)[0]) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);
  };

  return (
    <main className="flex min-h-screen w-full bg-[#FAFAFA] font-sans text-gray-900">
      {/* SECTION GAUCHE : Image & Branding */}
      <section className="relative hidden w-0 flex-1 lg:block h-screen">
        <Image
          src="/images/bg-image.jpg"
          alt="WhatWater Campaign"
          fill
          className="absolute inset-0 h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/10" />

        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
          {/* Logo Centré */}
          <div className="relative w-64 h-32 md:w-80 md:h-40">
            <Image
              src="/images/Logo.png"
              alt="What Water Powered by Koosmk"
              fill
              className="object-contain drop-shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* SECTION DROITE : Formulaire */}
      <section className="flex flex-1 flex-col justify-center items-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 bg-[#FCFCFC] w-full lg:w-[45%]">
        {/* Carte Flottante */}
        <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-10 sm:p-12">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1A1A1A] mb-2 font-urbanist">
              Connexion
            </h1>
            <p className="text-sm text-gray-500 font-medium">
              Veuillez entrer vos informations pour
              <br />
              vous connecter au système
            </p>
          </div>

          <div className="mt-10">
            <form action="#" className="space-y-5">
              {/* Champ Téléphone Dynamique */}
              <div className="relative">
                <label htmlFor="phone" className="sr-only">
                  Numéro de téléphone
                </label>

                <div className="relative">
                  {/* Trigger du Dropdown (Drapeau + Code) */}
                  <button
                    type="button"
                    onClick={toggleDropdown}
                    className="absolute inset-y-0 left-0 flex items-center pl-4 pr-2 space-x-2 z-20 cursor-pointer bg-transparent border-none outline-none focus:outline-none h-full"
                  >
                    <div className="shrink-0">{selectedCountry.flag}</div>
                    <span className="text-gray-500 text-sm font-medium">
                      {selectedCountry.dial_code}
                    </span>
                    <svg
                      className={`h-4 w-4 text-gray-400 transition-transform ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Menu Dropdown */}
                  {isDropdownOpen && (
                    <div className="absolute top-[110%] left-0 w-64 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-100 max-h-60 overflow-auto">
                      {COUNTRIES.map((country) => (
                        <button
                          key={country.code}
                          type="button"
                          onClick={() => selectCountry(country)}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors gap-3"
                        >
                          <span className="shrink-0">{country.flag}</span>
                          <span className="font-medium text-gray-900">
                            {country.name}
                          </span>
                          <span className="text-gray-400 ml-auto">
                            {country.dial_code}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Input Téléphone */}
                  <div className="relative">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="6 99 99 99 99"
                      className="block w-full rounded-lg border-0 bg-gray-50 py-4 text-gray-900 placeholder:text-gray-400 focus:ring-1 focus:ring-black sm:text-sm sm:leading-6 pl-[110px]"
                    />
                  </div>
                </div>

                {/* Backdrop invisible pour fermer le menu si on clique ailleurs */}
                {isDropdownOpen && (
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsDropdownOpen(false)}
                  />
                )}
              </div>

              {/* Champ Mot de passe Style 'Filled' */}
              <div>
                <label htmlFor="password" className="sr-only">
                  Mot de passe
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <svg
                      className="h-5 w-5 text-gray-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    placeholder="Mot de passe"
                    className="block w-full rounded-lg border-0 bg-gray-50 py-4 pl-12 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              {/* Lien Mot de passe oublié */}
              <div className="flex items-center justify-end">
                <div className="text-sm">
                  <span className="text-gray-900 font-medium">
                    Mot de passe oublié ?{" "}
                  </span>
                  <a
                    href="#"
                    className="font-bold text-[#1A1A1A] underline hover:no-underline transition-all underline-offset-2"
                  >
                    Cliquez ici
                  </a>
                </div>
              </div>

              {/* Bouton Continuer */}
              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-lg bg-[#221F20] px-3 py-4 text-base font-bold text-white shadow-sm hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black transition-all active:scale-[0.99]"
                >
                  Continuer
                </button>
              </div>
            </form>

            <div className="mt-8 text-center text-xs sm:text-sm">
              <span className="text-gray-600 font-medium">
                Vous n'avez pas de compte ?{" "}
              </span>
              <a
                href="#"
                className="font-bold text-[#1A1A1A] underline underline-offset-2 hover:text-black"
              >
                S'inscrire
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Footer (Hors de la carte) */}
        <Copyright />
      </section>
    </main>
  );
};

export default Login;
