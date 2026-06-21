import React from "react";
import { Mail, Phone, Instagram, Facebook, Youtube } from "lucide-react";

export default function TopBar() {
  return (
    <div className="w-full bg-[#111111] text-xs text-[#E7E2D8] py-2.5 px-4 md:px-8 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        {/* Contact Info */}
        <div className="flex flex-wrap justify-center items-center gap-6">
          <a
            href="mailto:fahrizalfahrizal2018@gmail.com"
            className="flex items-center gap-2 hover:text-[#C99700] transition-colors"
          >
            <Mail size={13} className="text-[#C99700]" />
            <span>fahrizalfahrizal2018@gmail.com</span>
          </a>
          <a
            href="https://wa.me/6285710475890"
            className="flex items-center gap-2 hover:text-[#C99700] transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Phone size={13} className="text-[#C99700]" />
            <span>0857-1047-5890</span>
          </a>
        </div>

        {/* Social Media and text */}
        <div className="flex items-center gap-4">
          <span className="text-[#5F5F5F]">Follow sosial media kami:</span>
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-[#C99700] transition-colors"
            >
              <Instagram size={14} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="hover:text-[#C99700] transition-colors"
            >
              <Facebook size={14} />
            </a>
            <a
              href="#"
              aria-label="Youtube"
              className="hover:text-[#C99700] transition-colors"
            >
              <Youtube size={14} />
            </a>
            <a
              href="#"
              aria-label="Tiktok"
              className="hover:text-[#C99700] transition-colors text-xs font-semibold leading-none"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
