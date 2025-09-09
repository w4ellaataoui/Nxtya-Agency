import { Entry } from "contentful";
import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button, useDisclosure } from "@chakra-ui/react";
import ProjectModal from "../../components/ProjectModal";
import ProjectsCarousel from "../../components/ProjectsCarousel";
import Book from "../../components/svg/Book";
import client from "../../helpers/contentfulClient";
import { ProjectType } from "../../helpers/types";
import heroImg from "../../public/img/design-hero-img.webp";
import grayBg from "../../public/img/gray-card.jpg";
import orangeBg from "../../public/img/orange-card.jpeg";
import styles from "../../styles/Design.module.scss";

const Ux = ({ projects }: { projects: ProjectType[] }) => {
  const [selectedProject, setselectedProject] = React.useState<ProjectType>();

  const {
    isOpen: isProjectModalOpen,
    onOpen,
    onClose: onCloseProjectModal,
  } = useDisclosure();

  const onOpenProject = (project: ProjectType) => {
    setselectedProject(project);
    onOpen();
  };

  return (
    <>
      <Head>
        <title>Agence UX UI design paris | Nxtya</title>
        <meta
          name="description"
          content="Nxtya Agence de conception UX UI design des site webs et des applications mobile iOS et android personalisés"
        />
        <link rel="canonical" href="https://nxtya.com/services/ux-ui-design" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Nxtya spécialisés dans UX/UI Design"
        />
        <meta
          property="og:description"
          content="Nxtya Agence de conception UX UI design des site webs et des applications mobile iOS et android personalisés"
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/ux-ui-design"
        />
        <meta
          name="twitter:title"
          content="Nxtya spécialisés dans UX/UI Design"
        />
        <meta
          name="twitter:description"
          content="Nxtya Agence de conception UX UI design des site webs et des applications mobile iOS et android personalisés"
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="2 minutes" />
      </Head>
      <main>
        <section className={` hero ${styles.hero}`}>
          <div className="container">
            <div className={`title introduction`}>
              <m.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "tween", duration: 0.5, ease: "easeOut" }}
              >
                <h1>Agence UX/UI Design</h1>
              </m.div>

              <p>
                Basée à Paris, notre <b>agence UX UI design</b> offre un
                accompagnement professionnel sur les méthodes & les démarches
                <b> User Experience</b> ou
                <b> Expérience utilisateur</b>. Nous vous propose des solutions
                rapides, efficaces et adoptent un design adapté aux mobiles afin
                de maximiser les conversions des visiteurs et de générer de
                nouveaux prospects pour nos clients.
                <br />
                Créée depuis des années, notre équipe{" "}
                <b>UX UI design à paris </b>
                assure le développement de supports internet vitrines,
                dynamiques, e-commerces, marchands, …
              </p>
              <m.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "tween", duration: 0.5, ease: "easeOut" }}
              >
                <Link href="/portfolio">
                  <Button size={"lg"} rightIcon={<Book></Book>}>
                    Portfolio
                  </Button>
                </Link>
              </m.div>
            </div>
            <div className="heroImg">
              <m.div
                initial={{ opacity: 0, x: 70 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ type: "tween", duration: 1, ease: "easeOut" }}
                style={{ height: "100%" }}
              >
                <Image priority src={heroImg} fill alt="design"></Image>
              </m.div>
            </div>
          </div>
        </section>
        <div style={{ background: "var(--bg-gray)" }}>
          <div className={`container ${styles.cards}`}>
            <div className={styles.card}>
              <Image src={orangeBg} alt="research"></Image>

              <div className={styles.cardHeader}>
                <h1>
                  <span>.01</span>
                  UX <br /> Research
                </h1>
              </div>
              <div className={styles.cardDescription}>
                Observation, recherche et tests pour comprendre, évaluer et
                améliorer l&apos;expérience utilisateur d'une application
                mobile/web.
              </div>
            </div>

            <div className={styles.card}>
              <Image src={orangeBg} alt="ux-design"></Image>

              <div className={styles.cardHeader}>
                <h1>
                  <span>.02</span>
                  UX <br /> Design
                </h1>
              </div>
              <div className={styles.cardDescription}>
                Création des experience utilisateur basés sur les résultat de
                nos recherches
              </div>
            </div>

            <div className={styles.card}>
              <Image src={grayBg} alt="ui-design"></Image>

              <div className={styles.cardHeader}>
                <h1>
                  <span>.03</span>
                  UI <br /> Design
                </h1>
              </div>
              <div className={styles.cardDescription}>
                Nous créons des interface-utilisateur fascinantes et uniques et
                modernes.
              </div>
            </div>
          </div>
          <div className="container">
            <p className={styles.cardsCommentary}>
              Nous avons acquis des années d&apos;expérience dans le secteur de
              la conception d&apos;interface utilisateur ou l&apos;ingénierie
              d&apos;interface utilisateur, et nous sommes devenus de plus en
              plus efficaces et compétents pour produire des sites qui répondent
              aux exigences des utilisateurs. Afin que l&apos;expérience du
              visiteur soit maximisée et qu&apos;il revienne.
            </p>
          </div>
          <section className={`${styles.showcase}`}>
            <div className={`container `}>
              <div className="title">
                <span>Vitrine</span>
                <h1>Nos projets récents.</h1>
              </div>
              {/* projects carousel  */}
              <ProjectsCarousel
                projects={projects}
                onOpenProject={onOpenProject}
              ></ProjectsCarousel>
            </div>
          </section>
          <section className={`alt ${styles.contact}`}>
            <div className="container">
              <div className="title alt">
                <span>PARLONS!</span>
                <h1>Vous avez un projet ?</h1>
              </div>
              <Button size={"lg"} variant="alt">
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </section>
        </div>
        {/* Projects modal */}
        {isProjectModalOpen && selectedProject && (
          <ProjectModal
            isOpen={isProjectModalOpen}
            onClose={onCloseProjectModal}
            project={selectedProject}
          ></ProjectModal>
        )}
      </main>
    </>
  );
};
export default Ux;
export async function getStaticProps() {
  const response = await client.getEntries({
    content_type: "project",
  });
  return {
    props: {
      projects: response.items
        .filter(
          (item: Entry<any>) =>
            !!item.fields.categories.find(
              (category: any) => category.fields.name === "UI/UX design"
            )
        )
        .map((item: Entry<any>) => ({
          ...item.fields,
          id: item.sys.id,
        })),
    },
  };
}
