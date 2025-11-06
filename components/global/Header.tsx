import React from "react";
import Container from "./Container";
import links from "@/utils/data/nav";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  return (
    <header className="fixed w-full top-0 py-8 bg-gray-900">
      <Container className="flex justify-between">
        <Link href="/"><Image src="/lg-logo.png" alt="lg-logo" width={100} height={50} /></Link>
        <nav className="navband flex gap-6 text-lg">
          {links.map((link) => {
          return (
              <Link key={link.href} href={link.href} className='flex items-center gap-x-2 '>
                <span className='capitalize'>{link.label}</span>
              </Link>
          );
        })}
        <Link href="/play/play-intro" className="py-2 font-bold">PLAY NOW</Link>
        </nav>
      </Container>
    </header>
  );
};

export default Header;
