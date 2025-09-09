import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import {
  Box,
  Collapse,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  useColorMode,
  useDisclosure,
} from "@chakra-ui/react";
import { toggleTheme } from "../../helpers/toggleTheme";
import Burger from "../svg/Burger";
import Facebook from "../svg/Facebook";
import Instagram from "../svg/Instagram";
import LinkedIn from "../svg/Linkedin";
import Logo from "../svg/Nxtya";
import LogoWhite from "../svg/NxtyaLight";
import Phone from "../svg/Phone";
import Plus from "../svg/Pus";
import Twitter from "../svg/Twitter";
import styles from "./Navbar.module.scss";

const Navbar = () => {
  const router = useRouter();
  const toggleMenuOpen = () => document.body.classList.toggle("open");
  const toggleFullWindowMenu = () =>
    document.body.classList.toggle("openFullWindow");
  const [stickyNav, setStickyNav] = useState(false);
  const [hideNav, setHideNav] = useState(false);
  const { colorMode, toggleColorMode } = useColorMode();
  const { isOpen: isDropDownOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isOpenWebDev,
    onOpen: onOpenWebDev,
    onClose: onCloseWebDev,
  } = useDisclosure();
  const {
    isOpen: isOpenMobileDev,
    onOpen: onOpenMobileDev,
    onClose: onCloseMobileDev,
  } = useDisclosure();
  const { isOpen: isMobileDropDownOpen, onToggle } = useDisclosure();
  const {
    isOpen: isWebDevSubmenuOpen,
    onClose: onCloseWebDevSubmenu,
    onToggle: onToggleWebDevSubmenu,
  } = useDisclosure();

  const {
    isOpen: isMobileDevSubmenuOpen,
    onClose: onCloseMobileDevSubmenu,
    onToggle: onToggleMobileDevSubmenu,
  } = useDisclosure();

  const changeNavStyle = () => {
    if (window.scrollY >= 20 && window.scrollY < 250) {
      setHideNav(true);
    } else {
      if (window.scrollY >= 250) {
        setHideNav(false);
        setStickyNav(true);
      } else {
        setStickyNav(false);
        setHideNav(false);
      }
    }
  };

  const changeNavColor = () => {
    var stickyOffset = document.getElementById("navbar")?.offsetTop || 0;
    var stickHeight = document.getElementById("navbar")?.offsetHeight || 0;
    let shouldNavChangeColors = false;
    //get all sections that has dark bg color or alternate to it depending on the theme
    const sections: NodeListOf<HTMLElement> = document.querySelectorAll(
      "section.alt,section.dark"
    );
    //loop through sections and apply adequate classname to the nav
    sections.forEach(function (k) {
      const _thisOffset = k.offsetTop;
      const _actPosition = _thisOffset - window.scrollY;
      if (
        _actPosition < stickyOffset + stickHeight / 2 &&
        _actPosition + k.offsetHeight > 0 + stickHeight / 2
      ) {
        document.getElementById("navbar")?.classList.add(
          //if light theme is activated or current section in always dark
          // ->apply darkNav class which changes font colors to white
          colorMode == "light" || k.classList.contains("dark")
            ? "darkNav"
            : "darkNav--invert"
        );
        shouldNavChangeColors = true;
      }
    });
    if (!shouldNavChangeColors) {
      document
        .getElementById("navbar")
        ?.classList.remove(
          colorMode == "light" ? "darkNav" : "darkNav--invert"
        );
    }
  };

  useEffect(() => {
    //close menus
    document.body.classList.remove("openFullWindow");
    document.body.classList.remove("open");
    onCloseWebDevSubmenu();
    onCloseMobileDevSubmenu();
    // adding the event on scroll change nav style
    window.addEventListener("scroll", changeNavStyle, { passive: true });
    window.addEventListener("scroll", changeNavColor, { passive: true });
    return () => {
      window.removeEventListener("scroll", changeNavStyle);
      window.removeEventListener("scroll", changeNavColor);
    };
  }, [
    router.pathname,
    colorMode,
    onCloseMobileDevSubmenu,
    onCloseWebDevSubmenu,
  ]);

  return (
    <div className={styles.navWrapper}>
      <nav
        className={`${
          stickyNav
            ? styles["navbar--sticky"]
            : hideNav
            ? styles["navbar--hidden"]
            : styles.navbar
        }`}
        id="navbar"
      >
        <div className={styles.navbarOverlay} onClick={toggleMenuOpen}></div>

        <h1 className={styles.navbarTitle}>
          {colorMode === "light" ? (
            <Link href="/">
              <Logo></Logo>
            </Link>
          ) : (
            <Link href="/">
              <LogoWhite></LogoWhite>
            </Link>
          )}
        </h1>

        <div className={styles.menuWrapper}>
          <nav className={styles.navbarMenu}>
            <span className={styles.mobileCloseBar}>
              <span onClick={toggleMenuOpen}>X</span>
              <span
                onClick={() => {
                  toggleTheme(toggleColorMode);
                }}
                className={`${styles.themeToggler} ${
                  colorMode == "light" ? styles.moon : styles.sun
                } `}
              ></span>
            </span>
            <Link
              href="/"
              type="button"
              className={router.pathname == "/" ? styles.active : ""}
            >
              Acceuil
            </Link>
            <Menu isOpen={isDropDownOpen || isOpenWebDev || isOpenMobileDev}>
              <MenuButton
                onMouseEnter={onOpen}
                onMouseLeave={() => {
                  if (!isOpenWebDev) onClose();
                }}
                onClick={() => router.push("/services")}
              >
                <Link
                  href={"/services"}
                  className={
                    router.pathname.includes("/services") ? styles.active : ""
                  }
                >
                  Services
                </Link>
              </MenuButton>
              <MenuList
                onMouseEnter={onOpen}
                onMouseLeave={onClose}
                // motionProps={}
              >
                <MenuItem>
                  <Link
                    href={"/services/ux-ui-design"}
                    className={
                      router.pathname == "/services/ux-ui-design"
                        ? styles.active
                        : ""
                    }
                  >
                    UX/UI Design
                  </Link>
                </MenuItem>
                {/* web dev submenu */}
                <Menu isOpen={isOpenWebDev} placement="right" offset={[0, 0]}>
                  <MenuButton
                    onMouseEnter={onOpenWebDev}
                    onMouseLeave={onCloseWebDev}
                    as={MenuItem}
                    className={styles.subMenu}
                    onClick={() => router.push("/services/web-development")}
                  >
                    <span
                      className={
                        router.pathname.includes("/services/web-development")
                          ? styles.active
                          : ""
                      }
                    >
                      Développement web
                    </span>
                    <Plus></Plus>
                  </MenuButton>
                  <MenuList
                    onMouseEnter={onOpenWebDev}
                    onMouseLeave={onCloseWebDev}
                  >
                    <MenuItem>
                      <Link
                        href={
                          "/services/web-development/creation-site-internet-vitrine"
                        }
                        className={
                          router.pathname ==
                          "/services/web-development/creation-site-internet-vitrine"
                            ? styles.active
                            : ""
                        }
                      >
                        Création Site Vitrine
                      </Link>
                    </MenuItem>
                    <MenuItem>
                      <Link
                        href={
                          "/services/web-development/creation-site-e-commerce"
                        }
                        className={
                          router.pathname ==
                          "/services/web-development/creation-site-e-commerce"
                            ? styles.active
                            : ""
                        }
                      >
                        Création Site E-Commerce
                      </Link>
                    </MenuItem>
                  </MenuList>
                </Menu>
                {/* mobile dev submenu */}
                <Menu
                  isOpen={isOpenMobileDev}
                  placement="right"
                  offset={[0, 0]}
                >
                  <MenuButton
                    onMouseEnter={onOpenMobileDev}
                    onMouseLeave={onCloseMobileDev}
                    as={MenuItem}
                    className={styles.subMenu}
                    onClick={() =>
                      router.push("/services/creation-application-mobile")
                    }
                  >
                    <span
                      className={
                        [
                          "/services/creation-application-mobile",
                          "/services/cross-platform",
                          "/services/native-swift-ios",
                          "/services/native-android-kotlin",
                        ].includes(router.pathname)
                          ? styles.active
                          : ""
                      }
                    >
                      Création application mobile
                    </span>
                    <Plus></Plus>
                  </MenuButton>
                  <MenuList
                    onMouseEnter={onOpenMobileDev}
                    onMouseLeave={onCloseMobileDev}
                  >
                    <MenuItem>
                      <Link
                        href="/services/cross-platform"
                        className={
                          router.pathname === "/services/cross-platform"
                            ? styles.active
                            : ""
                        }
                      >
                        React Native Mobile
                      </Link>
                    </MenuItem>
                    <MenuItem>
                      <Link
                        href="/services/native-swift-ios"
                        className={
                          router.pathname === "/services/native-swift-ios"
                            ? styles.active
                            : ""
                        }
                      >
                        Native Swift iOS
                      </Link>
                    </MenuItem>
                    <MenuItem>
                      <Link
                        href="/services/native-android-kotlin"
                        className={
                          router.pathname === "/services/native-android-kotlin"
                            ? styles.active
                            : ""
                        }
                      >
                        Native Android Kotlin
                      </Link>
                    </MenuItem>
                  </MenuList>
                </Menu>
                <MenuItem>
                  <Link
                    href="/services/developpeurs-et-designers-en-regie"
                    className={
                      router.pathname ===
                      "/services/developpeurs-et-designers-en-regie"
                        ? styles.active
                        : ""
                    }
                  >
                    Développeurs et Designers en régie
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    href="/services/developpement-blockchain"
                    className={
                      router.pathname === "/services/developpement-blockchain"
                        ? styles.active
                        : ""
                    }
                  >
                    Développement Blockchain
                  </Link>
                </MenuItem>
              </MenuList>
            </Menu>

            <Link
              href="/portfolio"
              type="button"
              className={router.pathname === "/portfolio" ? styles.active : ""}
            >
              Portfolio
            </Link>
            <Link
              href="/blog"
              type="button"
              className={router.pathname === "/blog" ? styles.active : ""}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              type="button"
              className={router.pathname === "/contact" ? styles.active : ""}
            >
              Contact
            </Link>
            {/* mobile menu */}
            <div className={styles.mobileMenu}>
              <Link
                href="/"
                type="button"
                className={router.pathname == "/" ? styles.active : ""}
              >
                Acceuil
              </Link>
              {/* Services mobile dropdown */}
              <span onClick={onToggle}>
                <Link
                  href="/services"
                  type="button"
                  className={
                    router.pathname.includes("/services") ? styles.active : ""
                  }
                >
                  {`   Services ${isMobileDropDownOpen ? "-" : "+"}`}
                </Link>
              </span>
              <Collapse in={isMobileDropDownOpen} animateOpacity>
                <Box
                  className={styles.nav}
                  sx={{
                    background: "var(--bg-alt) ",
                    color: "var(--text-alt)",
                    display: "flex",
                    flexDir: "column",
                    gap: "15px",
                    padding: "10px",
                    paddingLeft: "30px",
                    fontWeight: 500,
                  }}
                >
                  <Link
                    href={"/services/ux-ui-design"}
                    className={
                      router.pathname == "/services/ux-ui-design"
                        ? styles.active
                        : ""
                    }
                  >
                    UI/UX
                  </Link>
                  {/* web dev mobile submenu */}
                  <span>
                    <Link
                      href="/services/web-development"
                      className={
                        router.pathname.includes("/services/web-development")
                          ? styles.active
                          : ""
                      }
                    >
                      Développement web
                    </Link>

                    {isWebDevSubmenuOpen ? (
                      <span onClick={onToggleWebDevSubmenu}> -</span>
                    ) : (
                      <span onClick={onToggleWebDevSubmenu}> +</span>
                    )}
                  </span>
                  <Collapse in={isWebDevSubmenuOpen} animateOpacity>
                    <Box
                      className={styles.nav}
                      sx={{
                        background: "var(--bg-alt) ",
                        color: "var(--text-alt)",
                        display: "flex",
                        flexDir: "column",
                        gap: "15px",
                        padding: "10px 30px",
                        fontWeight: 500,
                      }}
                    >
                      <Link
                        href={
                          "/services/web-development/creation-site-internet-vitrine"
                        }
                        className={
                          router.pathname ==
                          "/services/web-development/creation-site-internet-vitrine"
                            ? styles.active
                            : ""
                        }
                      >
                        Site vitrine
                      </Link>
                      <Link
                        href={
                          "/services/web-development/creation-site-e-commerce"
                        }
                        className={
                          router.pathname ==
                          "/services/web-development/creation-site-e-commerce"
                            ? styles.active
                            : ""
                        }
                      >
                        Site E-commerce
                      </Link>
                    </Box>
                  </Collapse>

                  {/* mobile dev mobile submenu */}
                  <span>
                    <Link
                      href="/services/creation-application-mobile"
                      className={
                        [
                          "/services/creation-application-mobile",
                          "/services/cross-platform",
                          "/services/native-swift-ios",
                          "/services/native-android-kotlin",
                        ].includes(router.pathname)
                          ? styles.active
                          : ""
                      }
                    >
                      Développement mobile
                    </Link>

                    {isMobileDevSubmenuOpen ? (
                      <span onClick={onToggleMobileDevSubmenu}> -</span>
                    ) : (
                      <span onClick={onToggleMobileDevSubmenu}> +</span>
                    )}
                  </span>
                  <Collapse in={isMobileDevSubmenuOpen} animateOpacity>
                    <Box
                      className={styles.nav}
                      sx={{
                        background: "var(--bg-alt) ",
                        color: "var(--text-alt)",
                        display: "flex",
                        flexDir: "column",
                        gap: "15px",
                        padding: "10px",
                        paddingLeft: "30px",
                        fontWeight: 500,
                      }}
                    >
                      <Link
                        href="/services/cross-platform"
                        className={
                          router.pathname === "/services/cross-platform"
                            ? styles.active
                            : ""
                        }
                      >
                        React native
                      </Link>
                      <Link
                        href="/services/native-swift-ios"
                        className={
                          router.pathname === "/services/native-swift-ios"
                            ? styles.active
                            : ""
                        }
                      >
                        Swift
                      </Link>
                      <Link
                        href="/services/native-android-kotlin"
                        className={
                          router.pathname === "/services/native-android-kotlin"
                            ? styles.active
                            : ""
                        }
                      >
                        Kotlin
                      </Link>
                    </Box>
                  </Collapse>
                  <Link
                    href="/services/developpeurs-et-designers-en-regie"
                    className={
                      router.pathname ===
                      "/services/developpeurs-et-designers-en-regie"
                        ? styles.active
                        : ""
                    }
                  >
                    Développeurs et Designers en régie
                  </Link>
                  <Link
                    href="/services/developpement-blockchain"
                    className={
                      router.pathname === "/services/developpement-blockchain"
                        ? styles.active
                        : ""
                    }
                  >
                    Développement Blockchain
                  </Link>
                </Box>
              </Collapse>
              <Link
                href="/portfolio"
                type="button"
                className={
                  router.pathname === "/portfolio" ? styles.active : ""
                }
              >
                Portfolio
              </Link>
              <Link
                href="/blog"
                type="button"
                className={router.pathname === "/blog" ? styles.active : ""}
              >
                Blog
              </Link>
              <Link
                href="/contact"
                type="button"
                className={router.pathname === "/contact" ? styles.active : ""}
              >
                Contact
              </Link>
              <p className={styles.copyright}>
                © 2023 Nxtya Agency Tous droits réservés.
              </p>
            </div>
          </nav>
          <div className={styles["buttons"]}>
            <span
              onClick={() => {
                toggleTheme(toggleColorMode);
              }}
              className={`${styles.themeToggler} ${
                colorMode == "light" ? styles.moon : styles.sun
              } `}
            ></span>
            <button type="button" className={styles.call}>
              <Link href={"tel:0021650746116"}>
                <Phone></Phone>
              </Link>
            </button>

            <button
              type="button"
              className={styles["navbarBurger"]}
              onClick={toggleFullWindowMenu}
            >
              <Burger></Burger>
            </button>
            <button
              type="button"
              className={styles["navbarBurger--mobile"]}
              onClick={toggleMenuOpen}
            >
              <Burger></Burger>
            </button>
          </div>
        </div>

        {/* full window menu */}
        <nav className={styles.fullWindowMenu}>
          <div className={styles.wrapper}>
            <div className={styles.links}>
              <div className={styles.linkWrapper}>
                <span>01</span>
                <Link
                  href="/"
                  className={router.pathname === "/" ? styles.active : ""}
                >
                  <span className={styles.mask}>
                    <div className={styles.textContainer}>
                      <span className={`${styles.linkTitle1} ${styles.title} `}>
                        Acceuil
                      </span>
                      <span className={`${styles.linkTitle2} ${styles.title} `}>
                        Acceuil
                      </span>
                    </div>
                  </span>
                </Link>
              </div>
              <div className={styles.linkWrapper}>
                <span>02</span>
                <Link
                  href="/services"
                  className={
                    router.pathname.includes("/services") ? styles.active : ""
                  }
                >
                  <span className={styles.mask}>
                    <div className={styles.textContainer}>
                      <span className={`${styles.linkTitle1} ${styles.title} `}>
                        Services
                      </span>
                      <span className={`${styles.linkTitle2} ${styles.title} `}>
                        Services
                      </span>
                    </div>
                  </span>
                </Link>
              </div>
              <div className={styles.linkWrapper}>
                <span>03</span>
                <Link
                  href="/portfolio"
                  className={
                    router.pathname === "/portfolio" ? styles.active : ""
                  }
                >
                  <span className={styles.mask}>
                    <div className={styles.textContainer}>
                      <span className={`${styles.linkTitle1} ${styles.title} `}>
                        Portfolio
                      </span>
                      <span className={`${styles.linkTitle2} ${styles.title} `}>
                        Portfolio
                      </span>
                    </div>
                  </span>
                </Link>
              </div>
              <div className={styles.linkWrapper}>
                <span>04</span>
                <Link
                  href="/blog"
                  className={router.pathname === "/blog" ? styles.active : ""}
                >
                  <span className={styles.mask}>
                    <div className={styles.textContainer}>
                      <span className={`${styles.linkTitle1} ${styles.title} `}>
                        blog
                      </span>
                      <span className={`${styles.linkTitle2} ${styles.title} `}>
                        blog
                      </span>
                    </div>
                  </span>
                </Link>
              </div>
              <div className={styles.linkWrapper}>
                <span>05</span>
                <Link
                  href="/contact"
                  className={
                    router.pathname === "/contact" ? styles.active : ""
                  }
                >
                  <span className={styles.mask}>
                    <div className={styles.textContainer}>
                      <span className={`${styles.linkTitle1} ${styles.title} `}>
                        Contact
                      </span>
                      <span className={`${styles.linkTitle2} ${styles.title} `}>
                        Contact
                      </span>
                    </div>
                  </span>
                </Link>
              </div>
            </div>
            <div className={styles.contact}>
              <h2>Nos bureaux</h2>
              <h2>Paris</h2>
              <p> 31 Rue Godot de Mauroy, 75009 Paris</p>
              <h2>Tunis</h2> <p>17 Avenue de jugurtha-Mutuelle ville 1082</p>
              <h2>Monastir</h2>
              <p>
                Avenue Taieb El Mehiri El Maketeb 6ème étage 5000
                <br />
                contact@nxtya.com
              </p>
              <h2>Recrutement</h2>
              <p>
                jobs@nxtya.com
                <br />
                Tél: +33 9 63 66 16 89
              </p>
              <div className={styles.socials}>
                <Link
                  href="https://twitter.com/NxtyaAgency"
                  target="_blank"
                  referrerPolicy="no-referrer"
                >
                  <Twitter></Twitter>
                </Link>
                <Link
                  href="https://www.instagram.com/nxtya_agency/"
                  target="_blank"
                  referrerPolicy="no-referrer"
                >
                  <Instagram></Instagram>
                </Link>
                <Link
                  href="https://www.facebook.com/nxtya"
                  target="_blank"
                  referrerPolicy="no-referrer"
                >
                  <Facebook></Facebook>
                </Link>
                <Link
                  href="https://www.linkedin.com/company/nxtya/mycompany/"
                  target="_blank"
                  referrerPolicy="no-referrer"
                >
                  <LinkedIn></LinkedIn>
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </nav>
    </div>
  );
};
export default Navbar;
