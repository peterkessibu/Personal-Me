"use client";

import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { socialLinks } from "@/lib/site";

const icons = {
  GitHub: FaGithub,
  Email: FaEnvelope,
  LinkedIn: FaLinkedin,
  Instagram: FaInstagram,
  X: FaXTwitter,
} as const;

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social ${className}`}>
      {socialLinks.map((link) => {
        const Icon = icons[link.label];
        const external = link.href.startsWith("http");
        return (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.label}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="iconbtn"
          >
            <Icon size={18} />
          </a>
        );
      })}
    </div>
  );
}
