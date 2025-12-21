"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? "menu-active" : "";
  };

  return (
    <header id="header">
      <div className="container header-top">
        <div className="row">
          <div className="col-6 top-head-left">
            <ul>
              <li><a href="#">Visit Us</a></li>
              <li><a href="#">Buy Ticket</a></li>
            </ul>
          </div>
          <div className="col-6 top-head-right">
            <ul>
              <li><a href="#"><i className="fa fa-facebook"></i></a></li>
              <li><a href="#"><i className="fa fa-twitter"></i></a></li>
              <li><a href="#"><i className="fa fa-dribbble"></i></a></li>
              <li><a href="#"><i className="fa fa-behance"></i></a></li>
            </ul>
          </div>
        </div>
      </div>
      <hr />
      <div className="container">
        <div className="row align-items-center justify-content-between d-flex">
          <div id="logo">
            <Link href="/"><img src="/img/logo.png" alt="" title="" /></Link>
          </div>
          <nav id="nav-menu-container">
            <ul className="nav-menu">
              <li className={isActive("/")}><a href="/">Home</a></li>
              <li className={isActive("/about")}><a href="/about">About</a></li>
              <li className={isActive("/browse")}><a href="/browse">Collection</a></li>
              <li className={isActive("/artists")}><a href="/artists">Artists</a></li>
              <li className={isActive("/art-movements")}><a href="/art-movements">Movements</a></li>
              <li className={isActive("/education")}><a href="/education">Education</a></li>
              <li className={isActive("/contact")}><a href="/contact">Contact</a></li>     
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
