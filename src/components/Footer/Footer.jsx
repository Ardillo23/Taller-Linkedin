import Container from "../Container/Container";
import logo from "../../assets/images/logo-incluy-blanco.png";

import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaFacebook,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

const socialLinks = [
  {
    icon: FaFacebook,
    href: "https://www.facebook.com/facebook.comincluy/",
    title: "Facebook.com",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/_incluy/",
    title: "Instagram.com",
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/company/incluy/",
    title: "Linkedin.com",
  },
  {
    icon: FaTiktok,
    href: "https://www.tiktok.com/@incluy1",
    title: "Tiktok.com",
  },
  {
    icon: FaYoutube,
    href: "https://www.youtube.com/@Incluy",
    title: "Youtube.com",
  },
  {
    icon: FaWhatsapp,
    href: "https://api.whatsapp.com/send/?phone=56951018715&text&type=phone_number&app_absent=0",
    title: "WhatsApp.com",
  },
];

const Footer = () => {
  return (
    <footer id="contacto" className="bg-[#0a0e27] text-white pt-16 pb-8">
      <Container>
        {/* Parte superior */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          {/* Izquierda */}
          <div className="max-w-lg text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start">
              <img src={logo} alt="Incluy" className="h-12 w-auto" />

              <h2 className="text-3xl font-bold">Incluy</h2>
            </div>

            <p className="mt-6 text-blue-100 text-lg leading-8">
              Referentes Digitales para la Inclusión.
              <br />
              Tu comunidad digital sin barreras.
            </p>

            <a
              href="mailto:contacto@incluy.com"
              className="mt-6 inline-flex items-center gap-3 text-blue-100 hover:text-white transition"
            >
              <MdEmail size={22} />
              contacto@incluy.com
            </a>
          </div>

          {/* Derecha */}
          <div className="text-center md:text-right">
            <h3 className="text-2xl font-semibold">Taller de LinkedIn</h3>

            <div className="mt-6 space-y-3 text-blue-100">
              <p>Sábado 8 de Agosto</p>

              <p>11:00 hrs</p>

              <p>Modalidad Online</p>
            </div>
          </div>
        </div>

        {/* Línea divisoria */}

        <div className="border-t border-blue-300/20 my-10"></div>

        {/* Parte inferior */}

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-blue-100 text-sm">
            © 2026 Incluy · Todos los derechos reservados
          </p>

          <div className="flex items-center gap-3 ">
            {socialLinks.map(({ icon: Icon, href, title }, index) => (
              <a
                key={index}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#6344D4] transition-all duration-300 hover:scale-110 flex items-center justify-center"
                title={title}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
