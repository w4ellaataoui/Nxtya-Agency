import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { Button } from "@chakra-ui/react";
import ArrowRight from "../../../components/svg/ArrowRight";
import awsLogo from "../../../public/img/aws-logo.png.webp";
import graphqlLogo from "../../../public/img/graphql-3.png.webp";
import htmlLogo from "../../../public/img/htmlxs-min.png.webp";
import jsLogo from "../../../public/img/js-lang-3.png.webp";
import heroImg from "../../../public/img/laptop-vitrine.webp";
import laravelLogo from "../../../public/img/laravelxx.png.webp";
import mysqlLogo from "../../../public/img/mysql-min.png.webp";
import nodeLogo from "../../../public/img/nodexjsx.png.webp";
import phone from "../../../public/img/phone-vitrine.webp";
import phpLogo from "../../../public/img/php-lang.png.webp";
import pythonLogo from "../../../public/img/pythonn-min.png.webp";
import railsLogo from "../../../public/img/railsxx.png.webp";
import reactLogo from "../../../public/img/react-log.png.webp";
import cssLogo from "../../../public/img/xsscc.png.webp";
import styles from "../../../styles/SiteVitrine.module.scss";
const SitesVitrines = () => {
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };
  const imageVariants = {
    initial: { opacity: 0, transform: "translate(-50%, -40%) rotate(-17deg)" },
    show: { opacity: 1, transform: "translate(-50%, -50%) rotate(-17deg)" },
  };
  const paragraphVariantsA = {
    initial: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };
  const paragraphVariantsB = {
    initial: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0 },
  };
  return (
    <>
      <Head>
        <title>Création Site Internet Vitrine | Nxtya</title>
        <meta
          name="description"
          content="Découvrez notre solution pour la création de votre site internet vitrine professionnel: design et développement sur mesure"
        />
        <link
          rel="canonical"
          href="https://nxtya.com/services/web-development/creation-site-internet-vitrine/"
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Création site vitrine" />
        <meta
          property="og:description"
          content="Nxtya Agence de développement des sitesweb vitrine: design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/web-development/creation-site-internet-vitrine/"
        />
        <meta
          name="twitter:title"
          content="Nxtya agence de développement Création site vitrine"
        />
        <meta
          name="twitter:description"
          content="Nxtya Agence de développement des sitesweb vitrine: design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="6 minutes" />
      </Head>
      <main>
        <div className={`hero ${styles.hero}`}>
          <div className="container">
            <div className="introduction">
              <h1>
                <p>Création site vitrine </p>
                Notre offre personnalisée <br />
                <TypeAnimation
                  sequence={["adaptée à vos besoins", 1000, ""]}
                  wrapper="span"
                  cursor={true}
                  repeat={Infinity}
                />
              </h1>
              <p>
                Dans le cadre de votre stratégie digitale, votre site web
                vitrine constitue un outil de marketing fondamental parmi vos
                supports de communication. Similaire à une brochure et en
                fonction de votre activité, B2B ou B2C, il vous permet de
                présenter votre entreprise, votre association et vos services.
                Créer un site web vitrine, c&apos;est être visible sur Internet
                et renforcer votre image de marque et votre réputation auprès
                des internautes et des clients potentiels.
              </p>
            </div>
            <m.div
              className="heroImg"
              variants={containerVariants}
              initial="initial"
              whileInView="show"
            >
              <m.div id={styles.phone} variants={imageVariants}>
                <Image src={phone} fill alt="phone"></Image>
              </m.div>

              <m.div id={styles.laptop} variants={imageVariants}>
                <Image priority src={heroImg} fill alt="laptop"></Image>
              </m.div>
            </m.div>
          </div>
        </div>
        <section className="alt">
          <div className={` container ${styles.whyWorkWithUs}`}>
            <m.div
              variants={containerVariants}
              initial="initial"
              whileInView="show"
              className={styles.paragraphsWrapper}
            >
              <m.div className="title alt" variants={paragraphVariantsA}>
                <h1>
                  Pourquoi travailler avec notre agence de développement Web ?
                </h1>
              </m.div>
              <m.p variants={paragraphVariantsA}>
                La <b> création d&apos;un site internet vitrine</b> par une
                agence avec un web designer, un développeur et un chef de projet
                est la garantie d&apos;un site professionnel et fonctionnel.
                Qu&apos;il s&apos;agisse d&apos;un site web avec quelques
                rubriques ou d&apos;un site avec de nombreuses pages, notre
                équipe maîtrise tous les outils et les technologies nécessaires
                pour créer votre projet web.
              </m.p>
              <m.p variants={paragraphVariantsA}>
                Nos designers aiment concevoir des maquettes attrayantes, nos
                développeurs utilisent toujours des codes selon les normes W3C,
                tandis que nos rédacteurs et nos chargés SEO optimiseront vos
                pages pour les booster dans les divers moteurs de recherche.
              </m.p>
            </m.div>
          </div>
        </section>
        <section>
          <div className={` container ${styles.process}`}>
            <div className={styles.title}>
              <h1>Nos garanties pour créer un site vitrine performant</h1>
              <p>
                En tant qu&apos;agence web axée sur la performance, nous avons
                fixé des garanties pour atteindre les objectifs numériques de
                votre site vitrine.
              </p>
            </div>
            <m.div
              variants={containerVariants}
              initial="initial"
              whileInView="show"
              className={styles.paragraphsWrapper}
            >
              <m.div variants={paragraphVariantsB}>
                <h2>Une identité visuelle personnalisée</h2>
                <p>
                  Chaque site vitrine conçu par notre agence est unique. Nous
                  tenons compte de votre charte graphique et diffusons votre
                  image sur le web avec des rubriques personnalisées qui
                  respectent votre identité graphique, de votre logo à votre
                  pied de page.
                </p>
              </m.div>
              <m.div variants={paragraphVariantsB}>
                <h2>Une conception et une ergonomie optimales</h2>
                <p>
                  Nos développeurs expérimentés veillent à concevoir votre site
                  web vitrine de façon que les usagers puissent trouver les
                  informations dont ils ont besoin en quelques clics seulement.
                  Lors de la conception d'un site web vitrine, le design web, le
                  code HTML et CSS sont optimisés et adaptés aux ordinateurs,
                  tablettes et smartphones.
                </p>
              </m.div>
              <m.div variants={paragraphVariantsB}>
                <h2>Une gestion facile du contenu</h2>
                <p>
                  Pour ce type de site, nous utilisons des CMS performants. Ces
                  logiciels écrits en PHP vous fournit une interface
                  d'administration et un système de gestion de contenu qui vous
                  permettent de gérer votre site vitrine de manière
                  indépendante.
                </p>
              </m.div>
              <m.div variants={paragraphVariantsB}>
                <h2>Un référencement naturel au top</h2>
                <p>
                  Grâce à nos webmarketeurs expérimentés, chaque page est
                  optimisée selon les standards SEO. Ainsi, vous augmenterez
                  votre visibilité dans les recherches Google afin d'être
                  présent sur la première page des résultats de recherche.
                </p>
              </m.div>
            </m.div>
          </div>
        </section>
        <div className={styles.otherServices}>
          <div className="container">
            <div className={styles.title}>
              <h1>Autres services pour booster votre site vitrine</h1>
              <p>
                Nous proposons des services supplémentaires pour améliorer les
                performances de votre site. Cependant, pour une meilleure
                assistance, nous vous recommandons de contacter notre agence
                web.
              </p>
            </div>

            <div className={styles.paragraphsWrapper}>
              <div>
                <h2>Surveillance du trafic</h2>
                <p>
                  Google Analytics vous fournit un rapport précis sur le trafic
                  vers vos pages de produits. Ces données et nos conseils vous
                  aideront à augmenter les taux de conversion, à stimuler vos
                  ventes et vos revenus.
                </p>
              </div>
              <div>
                <h2>Maintenance du site web</h2>
                <p>
                  Avec notre contrat de maintenance, le webmaster ou le
                  développeur fournit un support technique réactif et efficace.
                </p>
              </div>
              <div>
                <h2>Hébergement web</h2>
                <p>
                  Nous pouvons héberger votre site web chez un fournisseur
                  d'hébergement de confiance ou de votre choix.
                </p>
              </div>

              <div>
                <h2>Nom de domaine de votre choix</h2>
                <p>
                  Nous pouvons acheter un nom de domaine pour votre site web que
                  vous pouvez enregistrer sur n'importe quel support, comme une
                  carte de visite.
                </p>
              </div>
              <div>
                <h2>Google Adwords</h2>
                <p>
                  Nous travaillerons avec un expert de Google Ads pour créer une
                  véritable stratégie de marketing pour votre activité en ligne.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="spacer"></div>
        <section className={`container ${styles.ourStack}`}>
          <div className="title">
            <h1>Notre Stack</h1>
          </div>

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
            <div className={styles.stack}>
              <div className={styles.stackLogo}>
                <Image src={laravelLogo} fill alt="laravel"></Image>
              </div>
            </div>
            <div className={styles.stack}>
              <div className={styles.stackLogo}>
                <Image src={railsLogo} fill alt="rails"></Image>
              </div>
            </div>
          </div>
        </section>
        <div className="spacer"></div>

        <section className={`container `}>
          <div className={`${styles.contactUs}`}>
            <div className="title">
              <h1>Discutons.</h1>
            </div>
            <Button size={"lg"} rightIcon={<ArrowRight></ArrowRight>}>
              <Link href="/contact">Nous contacter</Link>
            </Button>
          </div>
        </section>
        <div className="spacer"></div>
      </main>
    </>
  );
};
export default SitesVitrines;
