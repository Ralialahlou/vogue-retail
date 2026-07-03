import Head from "expo-router/head";
import { SITE_NAME, pageTitle, pageUrl } from "../lib/seo";

interface PageHeadProps {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
}

export function PageHead({ title, description, path = "", noindex = false }: PageHeadProps) {
  const fullTitle = pageTitle(title);
  const url = pageUrl(path);
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Head>
  );
}
