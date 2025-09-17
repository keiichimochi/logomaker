const macFonts = [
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

const webFonts = [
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

const allFonts = [...macFonts, ...webFonts];

const keywordInput = document.querySelector("#keyword");
const grid = document.querySelector("#font-grid");

function render(previewText) {
  const text = previewText.trim() === "" ? "Aile" : previewText;

  grid.innerHTML = allFonts
    .map(
      (font) => `
        <article class="card" data-font="${font.id}">
          <div class="card__badge" data-origin="${font.origin}">
            ${font.origin === "mac" ? "macOS" : "Web"}
          </div>
          <div class="card__preview" style="font-family: ${font.stack};">
            ${escapeHTML(text)}
          </div>
          <footer class="card__footer">
            <span class="card__name">${font.label}</span>
            <span class="card__stack">${font.stack}</span>
          </footer>
        </article>
      `
    )
    .join("");
}

function escapeHTML(value) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return value.replace(/[&<>"']/g, (char) => map[char]);
}

keywordInput.addEventListener("input", (event) => {
  render(event.target.value);
});

render(keywordInput.value);
