// Public-facing navigation links used by Navbar.jsx and Footer.jsx
export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Sewa Mobil", path: "/cars" },
  { label: "Testimoni", path: "/#testimonials-section" },
];

export const footerLinks = {
  company: [
    { label: "Tipe Mobil", path: "/cars" },
    { label: "Testimoni", path: "/#testimonials-section" },
  ],
  inventory: [
    { label: "Armada Sprinter", path: "/cars" },
    { label: "Armada Sedan", path: "/cars" },
    { label: "Hubungi Kami", path: "https://wa.me/6285710475890" },
  ],
  legal: [
    { label: "Syarat & Ketentuan", path: "/" },
    { label: "Kebijakan Privasi", path: "/" },
  ],
};
