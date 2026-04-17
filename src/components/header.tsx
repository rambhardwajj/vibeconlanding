"use client";
import Link from "next/link";
import ModernThemeToggle from "./theme-toggle";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { useRouter } from 'next/navigation';

export default function NavbarDemo() {

  const router = useRouter();
  const navItems = [
    {
      name: "Features",
      link: "#features",
    },
    {
      name: "Download Our App",
      link: "#app-download",
    },
    {
      name: "Leaderboard",
      link: "#leaderboard"
    },
    {
      name: "Community",
      link: "#community",
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (

    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <Link href="/" className="text-xl font-semibold z-50 tracking-tighter text-white dark:text-black">
          VIBEFIT<span className="text-[#C2F84F]">.</span>
        </Link>
        <NavItems items={navItems} />
        <div className="flex items-center gap-4">
          <ModernThemeToggle />

          <NavbarButton onClick={() => router.push('https://app.VIBEFIT.com/signup')} variant="primary">Start Free Trial</NavbarButton>
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <Link href="/" className="text-xl z-50 font-semibold tracking-tighter text-white dark:text-black">
            VIBEFIT<span className="text-[#C2F84F]">.</span>
          </Link>
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {navItems.map((item, idx) => (
            <Link
              key={`mobile-link-${idx}`}
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="relative text-white dark:text-black"
            >
              <span className="block">{item.name}</span>
            </Link>
          ))}
          <div className="flex w-full flex-col gap-4">
            <ModernThemeToggle />
            <NavbarButton
              onClick={() => router.push('https://app.VIBEFIT.com/signup')}
              variant="primary"
              className="w-full"
            >
              Start Free Trial
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>

  );
}