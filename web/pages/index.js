import Head from "next/head";

export default function Home() {
  return (
    <div className="min-h-screen">
      <style>
        {`
        body {
          background-color: #3bbed9;
        }
        `}
      </style>
      <Head>
        <title>patrick.cafe</title>
        <meta name="description" content="patrick.cafe" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <section
        className="px-10 mx-auto"
        style={{
          paddingTop: "max(40vh,200px)",
          maxWidth: "65ch",
        }}
      >
        <h1
          style={{
            fontFamily:
              "ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace",
            fontSize: "2.25em",
            marginBottom: ".8888889em",
          }}
          className=" mb-4 font-bold text-white"
        >
          patrick.app
        </h1>
      </section>
    </div>
  );
}
