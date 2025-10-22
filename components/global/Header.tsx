import React from "react";
import Container from "./Container";
import links from "@/utils/data/nav";
import Link from "next/link";

const Header = () => {
  return (
    <header className="fixed w-full top-0">
      <Container>
        <nav className="navband flex gap-2">
          {links.map((link) => {
          return (
              <Link key={link.href} href={link.href} className='flex items-center gap-x-2 '>
                <span className='capitalize'>{link.label}</span>
              </Link>
          );
        })}
        </nav>
      </Container>
    </header>
  );
};

export default Header;
