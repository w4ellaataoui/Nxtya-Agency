import Head from "next/head";
import Script from "next/script";
import React from "react";
import styles from "../styles/Blog.module.scss";
const Blog = () => {
  return (
    <>
      <Head>
        <link href="/rss-feed.css" rel="stylesheet"></link>
        <title>Blog • Nxtya</title>
        <meta
          name="description"
          content="Agence digital: Des experts en UX UI design, développement web et applications mobile Native et cross-platfom sur mesure"
        />
        <link rel="canonical" href="https://nxtya.com/blog/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Blog" />
        <meta
          property="og:description"
          content="Nxtya agence digital blog web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta property="og:url" content="https://nxtya.com/blog/" />
        <meta name="twitter:title" content="Blog" />
        <meta
          name="twitter:description"
          content="Nxtya agence digital blog web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="2 minutes" />
      </Head>
      <Script async defer src={"/rss-fetch.js"} />

      <section>
        <div className={`container ${styles.wrapper}`}>
          <div className="title">
            <h1>Blog</h1>
          </div>

          <div
            id="retainable-rss-embed"
            data-rss="https://medium.com/feed/better-programming"
            data-maxcols="3"
            data-layout="grid"
            data-poststyle="inline"
            data-readmore="Lire plus"
            data-buttonclass={`${styles.readMore}`}
            data-offset="-100"
          ></div>
        </div>
      </section>
    </>
  );
};

export default Blog;
