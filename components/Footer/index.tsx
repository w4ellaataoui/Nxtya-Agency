import Image from "next/image";
import Link from "next/link";
import React from "react";
import Envelope from "../svg/Envelope";
import LogoWhite from "../svg/NxtyaLight";
import Phone from "../svg/Phone";
import styles from "./Footer.module.scss";
const Footer = () => {
  return (
    <div className={`${styles.footer}`}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.siteMap}>
          <div className={styles.logo}>
            <LogoWhite></LogoWhite>
          </div>
          <ul>
            <li>
              <Link href="/"> Accueil </Link>
            </li>
            <li>
              <Link href="/services"> Services </Link>
            </li>
            <li>
              <Link href="/services/ux-ui-design"> UX/UI Design </Link>
            </li>
            <li>
              <Link href="/services/web-development"> Développement web </Link>
            </li>
            <li>
              <Link href="/services/cross-platform">Mobile: React Native</Link>
            </li>
            <li>
              <Link href="/services/native-swift-ios"> Développement iOS </Link>
            </li>
            <li>
              <Link href="/services/native-android-kotlin">
                Développement Android
              </Link>
            </li>
            <li>
              <Link href="/services/developpeurs-et-designers-en-regie">
                Développement en Régie
              </Link>
            </li>
            <li>
              <Link href="/portfolio"> Portfolio </Link>
            </li>
            <li>
              <Link href="/contact"> Contact </Link>
            </li>
            <li>
              <Link href="/blog"> Blog </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions"> Terms and conditions </Link>
            </li>
          </ul>
        </div>
        <div className={styles.offices}>
          <p className={styles.title}>Nos bureaux</p>
          <p>
            <b>Paris</b> <br />
            31 Rue Godot de Mauroy, 75009 <br /> Paris, France <br />
            <b>Tunis 17 </b> <br />
            Avenue de jugurtha-Mutuelle ville 1082 <br />
            <b>Monastir</b>
            <br />
            Avenue Taieb El Mehiri El Maketeb 6ème étage 5000 Monastir
          </p>
        </div>
        <div className={styles.contact}>
          <p className={styles.title}> Contactez-nous</p>
          <p>
            <Link href={"tel:0033963661689"}>
              <Phone></Phone> +33 9 63 66 16 89
            </Link>
            <Link href={"tel:0021650746116"}>
              <Phone></Phone>+216 50 746 116
            </Link>
            <Link href={"mailto:contact@nxtya.com"}>
              <Envelope></Envelope> contact@nxtya.com
            </Link>
          </p>
          <br />
          <p className={styles.title}> Recrutement</p>
          <p>
            Vous voulez rejoindre <br /> l&apos;aventure Nxtya? <br />
            <Link href={"mailto:contact@nxtya.com"}>
              <b> jobs@nxtya.com</b>
            </Link>
          </p>
          <br />
          <a
            href="https://www.sortlist.com/agency/nxtya-digital-agency?disableCache=true"
            target="_blank"
            rel="noreferrer"
            style={{ display: "inline-block", width: "140px", height: "40px" }}
          >
            <Image
              decoding="async"
              src="https://core.sortlist.com//_/apps/core/images/badges-fr/badge-flag-black-light-xs.svg"
              alt="flag"
              loading="lazy"
              width={140}
              height={40}
            />
          </a>
          {/* codeur */}
          {/* <div
            data-layout="none"
            data-style="dark"
            className="codeur-profile-widget"
            id="codeur-profile-widget-0"
          >
            <iframe
              allowTransparency={true}
              scrolling="no"
              frameBorder={0}
              allowFullScreen={false}
              style={{
                position: "static",
                display: "inline-block",
                visibility: "visible",
                maxWidth: "100%",
                minWidth: "240px",
                width: "240px",
                height: "170px",
                margin: 0,
                padding: 0,
                border: "none",
              }}
            >
              
            </iframe>
          </div> */}
        </div>
      </div>

      <div className={`container ${styles.copyrights}`}>
        <p>© 2023 Nxtya Agency</p>
        <p>Tous droits réservés.</p>
      </div>
    </div>
  );
};
export default Footer;
