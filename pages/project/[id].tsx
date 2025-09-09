import { Entry } from "contentful";
import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "@chakra-ui/react";
import ArrowLeft from "../../components/svg/ArrowLeft";
import ArrowRight from "../../components/svg/ArrowRight";
import client from "../../helpers/contentfulClient";
import { ProjectType } from "../../helpers/types";
import afterEffectLogo from "../../public/img/after-min.png.webp";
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
import spotifyLogo from "../../public/img/spotiy-min.png.webp";
import swiftLogo from "../../public/img/swift-min.png.webp";
import unityLogo from "../../public/img/unity3d.png.webp";
import vsCodeLogo from "../../public/img/vs-codex.png.webp";
import cssLogo from "../../public/img/xsscc.png.webp";
import styles from "../../styles/ProjectDetails.module.scss";
const ProjectDetails = ({ project }: { project: ProjectType }) => {
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  };
  const paragraphVariants = {
    initial: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0 },
  };
  return (
    <>
      <Head>
        <title> {`${project?.title} • Nxtya`} </title>
        <meta
          name="description"
          content="Nxtya Agence développement mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce à Paris..."
        />
        <link
          rel="canonical"
          href={`https://nxtya.com/project/${project?.id}`}
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={project?.title} />
        <meta
          property="og:description"
          content="Nxtya Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta
          property="og:url"
          content={`https://nxtya.com/project/${project?.id}`}
        />
        <meta name="twitter:title" content={project?.title} />
        <meta
          name="twitter:description"
          content="Nxtya Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="5 minutes" />
      </Head>
      <main>
        <section>
          <div className="container">
            <div className={styles.backArrow}>
              <Link href={"/portfolio"}>
                <ArrowLeft></ArrowLeft>
                <span>Retourner</span>
              </Link>
            </div>
            <m.div
              variants={containerVariants}
              initial="initial"
              whileInView="show"
              className={styles.presentation}
            >
              <m.div variants={paragraphVariants} className={styles.title}>
                <span>
                  {project.categories.map((category: any, i) => (
                    <span key={i}>
                      <Link
                        href={category.fields.link}
                      >{`${category.fields.name}`}</Link>
                      <i>{i < project.categories.length - 1 ? "." : ""}</i>
                    </span>
                  ))}
                </span>
                <h1>{project.title}</h1>
                <p className={styles.description}>{project.description} </p>
              </m.div>
              <div className={styles.details}>
                <m.h2 variants={paragraphVariants}>Task</m.h2>
                <m.h2 variants={paragraphVariants}>{project.task}</m.h2>
                <div className={styles.metadata}>
                  {Object.keys(project.metadata).map((metadata: string) => (
                    <div key={metadata}>
                      <m.span
                        variants={paragraphVariants}
                        className={styles.title}
                      >
                        {metadata}
                      </m.span>
                      <m.p variants={paragraphVariants}>
                        {/*  @ts-ignore */}
                        {project.metadata[metadata]}
                      </m.p>
                    </div>
                  ))}
                </div>
              </div>
            </m.div>
            <div className="spacer"></div>
            <div className={styles.images}>
              {project.images.map((image, i) => (
                <m.img
                  loading={i == 0 ? "eager" : "lazy"}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ ease: "easeIn", duration: 1.5, delay: 0.5 }}
                  key={`img-${i}`}
                  src={`https:${image.fields.file.url}`}
                  alt={`image-${i}`}
                  width="1200"
                  height="675"
                />
              ))}
            </div>
            <div className="spacer"></div>

            <div className={` ${styles.technos}`}>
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
                      <Image
                        src={afterEffectLogo}
                        fill
                        alt="afterEffect"
                      ></Image>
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
            <div className="spacer"></div>

            <div className={`${styles.contactUs}`}>
              <div className="title">
                <h1>Portfolio</h1>
              </div>
              <Button size={"lg"} rightIcon={<ArrowRight></ArrowRight>}>
                <Link href="/portfolio">Nos Projets Récents</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default ProjectDetails;
export async function getStaticPaths() {
  const response = await client.getEntries({ content_type: "project" });

  let paths = response.items.map((project) => ({
    params: {
      id: project.sys.id,
    },
  }));
  return {
    paths,
    fallback: false,
  };
}
export async function getStaticProps({ params }: { params: any }) {
  const response: Entry<any> = await client.getEntry(params.id);
  return {
    props: {
      project: { ...response.fields, id: response.sys.id },
    },
  };
}
