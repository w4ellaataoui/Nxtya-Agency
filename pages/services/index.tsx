import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { Button } from "@chakra-ui/react";
import ArrowRight from "../../components/svg/ArrowRight";
import afterEffectLogo from "../../public/img/after-min.png.webp";
import avatar1 from "../../public/img/avatar1.webp";
import avatar2 from "../../public/img/avatar2.webp";
import avatar3 from "../../public/img/avatar3.webp";
import awsLogo from "../../public/img/aws-logo.png.webp";
import clickUpLogo from "../../public/img/clickup-min.png.webp";
import discordLogo from "../../public/img/discord.png.webp";
import figmaLogo from "../../public/img/figmatest-minxx.png.webp";
import graphqlLogo from "../../public/img/graphql-3.png.webp";
import htmlLogo from "../../public/img/htmlxs-min.png.webp";
import jsLogo from "../../public/img/js-lang-3.png.webp";
import kotlinLogo from "../../public/img/kotlin.png.webp";
import mysqlLogo from "../../public/img/mysql-min.png.webp";
import nodeLogo from "../../public/img/nodexjsx.png.webp";
import photoshopLogo from "../../public/img/photoshopx.png.webp";
import phpLogo from "../../public/img/php-lang.png.webp";
import pythonLogo from "../../public/img/pythonn-min.png.webp";
import reactLogo from "../../public/img/react-log.png.webp";
import heroImg from "../../public/img/services-hero.webp";
import spotifyLogo from "../../public/img/spotiy-min.png.webp";
import swiftLogo from "../../public/img/swift-min.png.webp";
import unityLogo from "../../public/img/unity3d.png.webp";
import vsCodeLogo from "../../public/img/vs-codex.png.webp";
import cssLogo from "../../public/img/xsscc.png.webp";
import styles from "../../styles/Services.module.scss";
const Services = () => {
  const percentageRef = useRef<HTMLElement>(null);
  const tiltEffectSettings = {
    max: 10, // max tilt rotation (degrees (deg))
    perspective: 6000, // transform perspective, the lower the more extreme the tilt gets (pixels (px))
    scale: 1, // transform scale - 2 = 200%, 1.5 = 150%, etc..
    speed: 500, // speed (transition-duration) of the enter/exit transition (milliseconds (ms))
    easing: "cubic-bezier(.03,.98,.52,.99)", // easing (transition-timing-function) of the enter/exit transition
  };

  function cardMouseEnter(event: any) {
    setTransition(event);
  }

  function cardMouseMove(event: any) {
    const card = event.currentTarget;
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    const centerX = card.offsetLeft + cardWidth / 2;
    const centerY = card.offsetTop + cardHeight / 2;
    const mouseX = event.clientX - centerX;
    const mouseY = event.clientY - centerY;
    const rotateXUncapped =
      (+1 * tiltEffectSettings.max * mouseY) / (cardHeight / 2);
    const rotateYUncapped =
      (-1 * tiltEffectSettings.max * mouseX) / (cardWidth / 2);
    const rotateX =
      rotateXUncapped < -tiltEffectSettings.max
        ? -tiltEffectSettings.max
        : rotateXUncapped > tiltEffectSettings.max
        ? tiltEffectSettings.max
        : rotateXUncapped;
    const rotateY =
      rotateYUncapped < -tiltEffectSettings.max
        ? -tiltEffectSettings.max
        : rotateYUncapped > tiltEffectSettings.max
        ? tiltEffectSettings.max
        : rotateYUncapped;

    card.style.transform = `perspective(${tiltEffectSettings.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) 
                                scale3d(${tiltEffectSettings.scale}, ${tiltEffectSettings.scale}, ${tiltEffectSettings.scale})`;
  }

  function cardMouseLeave(event: any) {
    event.currentTarget.style.transform = `perspective(${tiltEffectSettings.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    setTransition(event);
  }

  function setTransition(event: any) {
    const card = event.currentTarget;
    clearTimeout(card.transitionTimeoutId);
    card.style.transition = `transform ${tiltEffectSettings.speed}ms ${tiltEffectSettings.easing}`;
    card.transitionTimeoutId = setTimeout(() => {
      card.style.transition = "";
    }, tiltEffectSettings.speed);
  }
  return (
    <>
      <Head>
        <title>Nxtya Services</title>
        <meta
          property="og:description"
          content="Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <link rel="canonical" href="https://nxtya.com/services" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Nxtya Services" />
        <meta
          property="og:description"
          content="Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta property="og:url" content="https://nxtya.com/services" />
        <meta name="twitter:title" content="Services" />
        <meta
          name="twitter:description"
          content="Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="8 minutes" />
      </Head>
      <main>
        <section className={`hero ${styles.hero}`}>
          <div className="container">
            <m.div
              className="heroImg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                easings: ["easeOut"],
              }}
            >
              <Image priority src={heroImg} alt="services"></Image>
            </m.div>
            <div className="introduction">
              <m.h1
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 1,
                  easings: ["easeOut"],
                }}
              >
                L’agilité en soi est une stratégie
              </m.h1>
              <div className={styles.dialogues}>
                <m.div
                  className={styles.dialogue}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 1,
                    easings: ["easeOut"],
                  }}
                >
                  <Image
                    src={avatar1}
                    className={styles.avatar}
                    alt="avatar"
                  ></Image>
                  <p>
                    Une agence créative multinationale avec une équipe avec plus
                    de 12 ans d’expérience dans le domaine de la croissance, de
                    l’art numérique et des expériences engageantes..
                  </p>
                </m.div>
                <m.div
                  className={styles.dialogue}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 1,
                    easings: ["easeOut"],
                  }}
                >
                  <Image
                    src={avatar2}
                    className={styles.avatar}
                    alt="avatar"
                  ></Image>
                  <p>
                    Nous sommes spécialisés dans la stratégie, le design et le
                    développement d’applications captivantes et rentables.
                  </p>
                </m.div>
                <m.div
                  className={styles.dialogue}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 1,
                    easings: ["easeOut"],
                  }}
                >
                  <Image
                    src={avatar3}
                    className={styles.avatar}
                    alt="avatar"
                  ></Image>
                  <p>
                    Accompagnés de développeurs experts depuis plus de 10 ans
                    dans la création des sites web d’applications mobiles, vous
                    aurez toutes les cartes en main pour générer de la
                    croissance avec un produit pérenne et de qualité.
                  </p>
                </m.div>
              </div>
            </div>
          </div>
        </section>

        <section className={`dark ${styles.darkSection}`}>
          <div className="container">
            <div className={styles.intro}>
              <m.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 1,
                  easings: ["easeOut"],
                  type: "tween",
                }}
                className="title "
              >
                <h1>Nos Services</h1>
                <p>
                  En utilisant les approches de conception les plus
                  <b> récentes </b>
                  et les
                  <b> technologies </b> les plus récentes, nous veillerons à ce
                  que votre nouveau <b>site web</b> ou app <b>mobile</b> soit
                  visible, accessible et <b>respectueux </b> de
                  <b>l&apos;environnement</b>.
                </p>
              </m.div>

              <div className={styles.uxBar}>
                <p>Expérience de l'utilisateur en termes de performances</p>
                <div className={styles.animatedProgress}>
                  <m.span
                    initial={{ width: 0 }}
                    whileInView={{ width: "98%" }}
                    viewport={{ once: true }}
                    onUpdate={(value) => {
                      const width: string = value.width as string;
                      const progress = Number(width.slice(0, -1)).toFixed(0);
                      if (percentageRef.current)
                        percentageRef.current.textContent = `${progress}%`;
                    }}
                    transition={{
                      type: "tween",
                      duration: 2,
                      ease: "easeOut",
                    }}
                  >
                    <div className={styles.progressTooltip}>
                      <span ref={percentageRef}></span>
                    </div>
                  </m.span>
                </div>
              </div>
            </div>
            <h2 className={styles.subtitle}>Livrable</h2>
            <div className={styles.cardsWrapper}>
              <m.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className={styles.card}
                onMouseEnter={cardMouseEnter}
                onMouseLeave={cardMouseLeave}
                onMouseMove={cardMouseMove}
              >
                <Link href="/services/ux-ui-design">
                  <h2>
                    UX <br />
                    research
                  </h2>
                  <p>
                    Nos services de découverte et de recherche sur
                    l'utilisabilité sont axés sur les résultats de votre
                    entreprise.
                  </p>
                </Link>
              </m.div>

              <m.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className={styles.card}
                onMouseEnter={cardMouseEnter}
                onMouseLeave={cardMouseLeave}
                onMouseMove={cardMouseMove}
              >
                <Link href="/services/ux-ui-design">
                  <h2
                    style={{
                      color: "#a8dadc",
                    }}
                  >
                    UX/UI <br />
                    Design
                  </h2>
                  <p>
                    l'une des meilleures entreprises digital du marché, on
                    propose une gamme complète de style visuel aligné avec une
                    'expérience utilisateur parfaite.
                  </p>
                </Link>
              </m.div>
              <m.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className={styles.card}
                onMouseEnter={cardMouseEnter}
                onMouseLeave={cardMouseLeave}
                onMouseMove={cardMouseMove}
              >
                <Link href="/services/web-development">
                  <h2
                    style={{
                      color: "#d7f0ff",
                    }}
                  >
                    Développement <br />
                    Front et back
                  </h2>
                  <p>
                    Le back-end est la partie qui n&apos;est pas accessible aux
                    utilisateurs finaux au contraire du développement front-end
                    qui représente la partie visuelle perçue par le client, nous
                    gérons les deux parfaitement.
                  </p>
                </Link>
              </m.div>
              <m.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className={styles.card}
                onMouseEnter={cardMouseEnter}
                onMouseLeave={cardMouseLeave}
                onMouseMove={cardMouseMove}
              >
                <h2
                  style={{
                    color: "#efe4e5",
                  }}
                >
                  Maintenance <br />
                  et mises à jour
                </h2>
                <p>
                  le vrai défi commence après le premier jour de mise en ligne.
                  nous pouvons gérer sa croissance et ses besoins de mise à
                  niveau avec une excellente infrastructure de serveurs pour les
                  besoins du web et des applications mobiles en fonction du
                  domaine d'activité de l'application.
                </p>
              </m.div>
            </div>
            <div className="spacer"></div>
            <h2 className={styles.subtitle} style={{ borderBottom: "none" }}>
              Développeurs en Régie
            </h2>

            <div className={styles["cardsWrapper--dev"]}>
              <div className={styles.card}>
                <h2>Flexibilité</h2>
                <p>
                  Un projet débute selon vos besoins et s&apos;arrête quand vous
                  le désirez. Ainsi, il peut durer quelques mois, ou un an. Il
                  peut aussi évoluer et reprendre en fonction de vos exigences
                  et de votre organisation en interne.Le gain de temps est réel
                  car le consultant en régie vient simplement intégrer votre
                  équipe, sans bouleverser votre manière de travailler.
                </p>
              </div>

              <div className={styles.card}>
                <h2>Disponibilité immédiate</h2>
                <p>
                  Trouver le bon profil s&apos;avère consommer votre temps et
                  vos ressources. A travers Nxtya un développeur en régie
                  adéquat vient apporter son expertise à votre équipe en un rien
                  de temps étant donné notre vivier de professionnels.
                </p>
              </div>

              <div className={styles.card}>
                <h2>Coûts</h2>
                <p>
                  Plutôt que de gaspiller du temps et de l&apos;argent avec une
                  équipe interne, envisagez d&apos;externaliser votre projet
                  avec la gouvernance off-shore ou near-shore.De plus, nous
                  valorisons divers aspects et bien plus de tâches transversales
                  comme le processus de projet, la communication…
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className={`container ${styles.technos}`}>
            <div className={styles.heading}>
              <h1>
                Outils et technologies <br /> qui nous inspirent et que nous
                aimons utiliser
              </h1>
              <span>UX/UI design, développement & gestion des projets</span>
            </div>

            <div className={styles.technosList}>
              <div className={styles.stackWrapper}>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={reactLogo} fill alt="react"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={nodeLogo} fill alt="node"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={awsLogo} fill alt="aws"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={mysqlLogo} fill alt="mysql"></Image>
                  </div>
                </div>
              </div>
              <div className={styles.stackWrapper}>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={pythonLogo} fill alt="python"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={jsLogo} fill alt="javascript"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={cssLogo} fill alt="css"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={htmlLogo} fill alt="html"></Image>
                  </div>
                </div>
              </div>

              <div className={styles.stackWrapper}>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={photoshopLogo} fill alt="photoshop"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={kotlinLogo} fill alt="kotlin"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={swiftLogo} fill alt="swift"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={unityLogo} fill alt="unity"></Image>
                  </div>
                </div>
              </div>

              <div className={styles.stackWrapper}>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={phpLogo} fill alt="php"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={graphqlLogo} fill alt="graphql"></Image>
                  </div>
                </div>

                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={vsCodeLogo} fill alt="vscode"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={figmaLogo} fill alt="figma"></Image>
                  </div>
                </div>
              </div>

              <div className={styles.stackWrapper}>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={discordLogo} fill alt="discord"></Image>
                  </div>
                </div>
                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={afterEffectLogo} fill alt="afterEffect"></Image>
                  </div>
                </div>

                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={clickUpLogo} fill alt="clickUp"></Image>
                  </div>
                </div>

                <div className={styles.stack}>
                  <div className={styles.stackLogo}>
                    <Image src={spotifyLogo} fill alt="spotify"></Image>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`container `}>
          <div className={`${styles.contactUs}`}>
            <div className="title">
              <h1>Prenons contact</h1>
            </div>
            <Button size={"lg"} rightIcon={<ArrowRight></ArrowRight>}>
              <Link href="/contact">Contactez-nous</Link>
            </Button>
          </div>
        </section>
        <div className="spacer"></div>
      </main>
    </>
  );
};
export default Services;
