import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content="Nxtya" />
      <meta property="og:image" content="/img/share-logo.webp" />
      <meta property="og:image:width" content="725" />
      <meta property="og:image:height" content="396" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@nxtyaagency" />

      <meta property="article:publisher" content="https://facebook.com/nxtya" />
      <meta
        property="article:modified_time"
        content="2023-01-11T12:59:57+00:00"
      />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      ></meta>
      <link
        rel="icon"
        href="/img/cropped-fav-150x150.webp"
        sizes="32x32"
      ></link>
      <link
        rel="icon"
        href="/img/cropped-fav-200x200.webp"
        sizes="192x192"
      ></link>
      <link rel="apple-touch-icon" href="/img/cropped-fav-200x200.webp" />
      <meta
        name="msapplication-TileImage"
        content="/img/cropped-xxfav-300x300.png"
      ></meta>

      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
