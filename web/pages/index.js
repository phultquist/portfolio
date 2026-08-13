import Head from "next/head";
import { useEffect, useRef, useState } from "react";

const modalDetails = {
  thoughts: {
    title: "What is this?",
    content: (
      <p>
        I am writing my thoughts, mostly to keep myself honest. Some are about
        tech, some are more general.
      </p>
    ),
  },
  books: {
    title: "Books",
    content: (
      <ul className="space-y-2">
        <li>
          <cite>Gödel, Escher, Bach</cite> — Douglas Hofstadter
        </li>
        <li>
          <cite>Surfaces and Essences</cite> — Douglas Hofstadter and Emmanuel
          Sander
        </li>
        <li>
          <cite>Animal Farm</cite> — George Orwell
        </li>
        <li>
          <cite>Noise</cite> — Daniel Kahneman, Olivier Sibony, and Cass
          Sunstein
        </li>
        <li>
          <cite>Skin in the Game</cite> — Nassim Nicholas Taleb
        </li>
        <li>
          <cite>The Selfish Gene</cite> — Richard Dawkins
        </li>
        <li>
          <cite>The Stuff of Thought</cite> — Steven Pinker
        </li>
        <li>
          <cite>Anna Karenina</cite> — Leo Tolstoy
        </li>
        <li>
          <cite>Poor Charlie&apos;s Almanack</cite> — Charles T. Munger
        </li>
        <li>
          <cite>Measurement</cite> — Paul Lockhart
        </li>
      </ul>
    ),
  },
  about: {
    title: "More",
    content: <p>Live in San Francisco, from Chicago. Love The Beatles!</p>,
  },
};

export default function Home() {
  const [activeModal, setActiveModal] = useState(null);
  const closeButtonRef = useRef(null);
  const modal = activeModal ? modalDetails[activeModal] : null;

  useEffect(() => {
    if (!activeModal) return;

    const previouslyFocused = document.activeElement;
    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function closeOnEscape(event) {
      if (event.key === "Escape") setActiveModal(null);
    }

    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus();
    };
  }, [activeModal]);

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
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-white text-lg">
          <a
            href="https://x.com/_patrickhult"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            X / Twitter
          </a>
          <a
            href="mailto:hi@patrick.app"
            className="underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            Email
          </a>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-sm text-white">
          <button
            type="button"
            className="p-0 bg-transparent border-0 text-left cursor-pointer hover:underline focus:underline underline-offset-4 focus:outline-none"
            onClick={() => setActiveModal("thoughts")}
          >
            What is this?
          </button>
          <button
            type="button"
            className="p-0 bg-transparent border-0 text-left cursor-pointer hover:underline focus:underline underline-offset-4 focus:outline-none"
            onClick={() => setActiveModal("books")}
          >
            Books
          </button>
          <button
            type="button"
            className="p-0 bg-transparent border-0 text-left cursor-pointer hover:underline focus:underline underline-offset-4 focus:outline-none"
            onClick={() => setActiveModal("about")}
          >
            More
          </button>
        </div>
      </section>
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black bg-opacity-30"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveModal(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative w-full max-w-lg max-h-full overflow-y-auto p-6 pr-14 text-white"
            style={{ backgroundColor: "#3bbed9" }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close"
              className="absolute top-4 right-4 p-0 bg-transparent border-0 cursor-pointer hover:underline focus:underline focus:outline-none"
              onClick={() => setActiveModal(null)}
            >
              X
            </button>
            <h2 id="modal-title" className="mb-4 text-lg font-semibold">
              {modal.title}
            </h2>
            <div className="leading-relaxed">{modal.content}</div>
          </div>
        </div>
      )}
    </div>
  );
}
