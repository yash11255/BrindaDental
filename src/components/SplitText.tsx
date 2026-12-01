import { Fragment } from "react";

/** Splits a heading into words that slide up one after another.
 *  Wrap italic accents in *asterisks*: "Your *smile*, our craft". Plays when a [data-reveal] ancestor enters view,
 *  or immediately when an ancestor has the `split-now` class. Screen readers get the plain sentence. */
export default function SplitText({
  text,
  start = 0,
  accentClassName = "text-gold",
}: {
  text: string;
  start?: number;
  accentClassName?: string;
}) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text.replace(/\*/g, "")}</span>
      <span aria-hidden>
        {(() => {
          // Track *accent* spans that may cover several words ("*Dr. Sukhmani*").
          let open = false;
          return words.map((w) => {
            const starts = w.startsWith("*");
            const ends = /\*[.,!?]?$/.test(w);
            const accent = open || starts;
            if (starts && !ends) open = true;
            if (ends) open = false;
            return { w, accent };
          });
        })().map(({ w, accent: italic }, i) => {
          const clean = w.replace(/\*/g, "");
          return (
            <Fragment key={i}>
              <span className="split-word">
                <span style={{ ["--i" as string]: i + start }} className={italic ? accentClassName : undefined}>{clean}</span>
              </span>
              {i < words.length - 1 && " "}
            </Fragment>
          );
        })}
      </span>
    </>
  );
}
