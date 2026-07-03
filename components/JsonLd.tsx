import Head from "expo-router/head";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // react-helmet-async (which expo-router/head wraps) reads a raw `innerHTML`
  // prop on <script> tags it manages — not a standard React DOM prop.
  const scriptProps = { type: "application/ld+json", innerHTML: JSON.stringify(data) } as any;
  return (
    <Head>
      <script {...scriptProps} />
    </Head>
  );
}
