import { useState } from "react";
import type { LinksFunction } from "@remix-run/node";

import stylesHref from "../styles/index.css?url";

type FontSpec = {
  id: string;
  label: string;
  stack: string;
  origin: "mac" | "web";
};

const macFonts: FontSpec[] = [
  {
    id: "helvetica-neue",
    label: "Helvetica Neue",
    stack: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    origin: "mac"
  },
  {
    id: "avenir",
    label: "Avenir",
    stack: '"Avenir", "Avenir Next", "Segoe UI", sans-serif',
    origin: "mac"
  },
  {
    id: "gill-sans",
    label: "Gill Sans",
    stack: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif',
    origin: "mac"
  },
  {
    id: "futura",
    label: "Futura",
    stack: '"Futura", "Trebuchet MS", Arial, sans-serif',
    origin: "mac"
  },
  {
    id: "copperplate",
    label: "Copperplate",
    stack: '"Copperplate", "Copperplate Gothic Light", serif',
    origin: "mac"
  },
  {
    id: "didot",
    label: "Didot",
    stack: '"Didot", "Bodoni MT", serif',
    origin: "mac"
  },
  {
    id: "baskerville",
    label: "Baskerville",
    stack: '"Baskerville", "Times New Roman", serif',
    origin: "mac"
  },
  {
    id: "times-new-roman",
    label: "Times New Roman",
    stack: '"Times New Roman", Times, serif',
    origin: "mac"
  },
  {
    id: "courier",
    label: "Courier",
    stack: '"Courier", "Courier New", monospace',
    origin: "mac"
  },
  {
    id: "american-typewriter",
    label: "American Typewriter",
    stack: '"American Typewriter", "Courier New", monospace',
    origin: "mac"
  }
];

const webFonts: FontSpec[] = [
  {
    id: "inter",
    label: "Inter",
    stack: '"Inter", "Helvetica Neue", Arial, sans-serif',
    origin: "web"
  },
  {
    id: "montserrat",
    label: "Montserrat",
    stack: '"Montserrat", "Helvetica Neue", sans-serif',
    origin: "web"
  },
  {
    id: "poppins",
    label: "Poppins",
    stack: '"Poppins", "Segoe UI", sans-serif',
    origin: "web"
  },
  {
    id: "raleway",
    label: "Raleway",
    stack: '"Raleway", "Gill Sans", sans-serif',
    origin: "web"
  },
  {
    id: "roboto-mono",
    label: "Roboto Mono",
    stack: '"Roboto Mono", "SFMono-Regular", monospace',
    origin: "web"
  },
  {
    id: "oswald",
    label: "Oswald",
    stack: '"Oswald", "Arial Narrow", sans-serif',
    origin: "web"
  },
  {
    id: "lobster",
    label: "Lobster",
    stack: '"Lobster", "Brush Script MT", cursive',
    origin: "web"
  },
  {
    id: "pacifico",
    label: "Pacifico",
    stack: '"Pacifico", "Comic Sans MS", cursive',
    origin: "web"
  },
  {
    id: "merriweather",
    label: "Merriweather",
    stack: '"Merriweather", Georgia, serif',
    origin: "web"
  },
  {
    id: "bebas-neue",
    label: "Bebas Neue",
    stack: '"Bebas Neue", "Impact", sans-serif',
    origin: "web"
  }
];

export const links: LinksFunction = () => [{ rel: "stylesheet", href: stylesHref }];

export default function Index() {
  const [keyword, setKeyword] = useState("Aile");
  const previewText = keyword.trim() === "" ? "Aile" : keyword;

  const allFonts = [...macFonts, ...webFonts];

  return (
    <main className="page">
      <header className="page__hero">
        <div>
          <p className="page__tag">Remix ロゴサンプラー</p>
          <h1>Aile ロゴメーカー</h1>
          <p className="page__lede">
            入力したキーワードを 20 種類のフォント（macOS 標準 10 / Web 10）で即座にプレビューします。
          </p>
        </div>
        <label className="keyword-input">
          <span>キーワード</span>
          <input
            type="text"
            value={keyword}
            placeholder="Aile"
            onChange={(event) => setKeyword(event.target.value)}
          />
          <small>未入力の場合は既定の “Aile” が表示されます。</small>
        </label>
      </header>

      <section className="grid">
        {allFonts.map((font) => (
          <article key={font.id} className="card">
            <div className="card__badge" data-origin={font.origin}>
              {font.origin === "mac" ? "macOS" : "Web"}
            </div>
            <div className="card__preview" style={{ fontFamily: font.stack }}>
              {previewText}
            </div>
            <footer className="card__footer">
              <span className="card__name">{font.label}</span>
              <span className="card__stack">{font.stack}</span>
            </footer>
          </article>
        ))}
      </section>
    </main>
  );
}
