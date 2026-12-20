// Ejecutar desde la raíz del proyecto: node --test tests/catalog.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const SITE_URL = "https://web-seller-r7m3.onrender.com/";
const MAX_PREVIEW_BYTES = 300 * 1024;

const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");

function createElement() {
  const attributes = {};
  return {
    attributes,
    dataset: {},
    children: [],
    className: "",
    innerHTML: "",
    setAttribute: (name, value) => {
      attributes[name] = value;
    },
    appendChild(child) {
      this.children.push(child);
    },
  };
}

// Carga los scripts del sitio en un contexto aislado, con un DOM mínimo.
function loadCatalog() {
  const grid = createElement();
  const context = vm.createContext({
    Intl,
    encodeURIComponent,
    document: { createElement, getElementById: () => grid, addEventListener: () => {} },
  });
  vm.runInContext(read("js/products.js"), context);
  vm.runInContext(read("js/script.js"), context);
  return { grid, run: (code) => vm.runInContext(code, context) };
}

function loadProducts() {
  return JSON.parse(loadCatalog().run("JSON.stringify(PRODUCTS)"));
}

function buildBoth(vendido) {
  const { run } = loadCatalog();
  const product = `({ ...PRODUCTS[0], vendido: ${vendido} })`;
  return { card: run(`buildProductCard(${product})`), modal: run(`buildModalContent(${product})`) };
}

test("muestra los vendidos al final sin alterar PRODUCTS", () => {
  const { grid, run } = loadCatalog();
  const ids = loadProducts().map((p) => p.id);
  run("PRODUCTS[0].vendido = true; PRODUCTS[2].vendido = true;");

  run("renderProducts()");

  const expected = [...ids.filter((_, i) => i !== 0 && i !== 2), ids[0], ids[2]];
  assert.deepEqual(grid.children.map((card) => card.dataset.id), expected);
  assert.equal(run("PRODUCTS.map((p) => p.id).join()"), ids.join());
});

test("un artículo vendido no ofrece botón ni enlace de WhatsApp", () => {
  const { card, modal } = buildBoth(true);

  assert.match(card.className, /product-card--sold/);
  assert.match(card.attributes["aria-label"], /vendido/i);
  assert.match(card.innerHTML, /Vendido/);
  assert.doesNotMatch(card.innerHTML, /Me interesa/);
  assert.match(modal, /Vendido/);
  assert.match(modal, /Este artículo ya se vendió\./);
  assert.doesNotMatch(modal, /wa\.me/);
});

test("un artículo disponible conserva su estado, el botón y el enlace de WhatsApp", () => {
  const { card, modal } = buildBoth(false);
  const { estado } = loadProducts()[0];

  assert.doesNotMatch(card.className, /product-card--sold/);
  assert.doesNotMatch(card.attributes["aria-label"], /vendido/i);
  assert.ok(card.innerHTML.includes(estado));
  assert.match(card.innerHTML, /Me interesa/);
  assert.match(modal, /https:\/\/wa\.me\/\d+\?text=/);
  assert.doesNotMatch(modal, /ya se vendió/);
});

test("ningún producto tiene textos o viñetas vacías", () => {
  loadProducts().forEach((product) => {
    Object.entries(product).forEach(([field, value]) => {
      const values = Array.isArray(value) ? value : [value];
      assert.ok(values.length > 0, `${product.id}.${field} no tiene elementos`);
      values
        .filter((item) => typeof item === "string")
        .forEach((item) => assert.notEqual(item.trim(), "", `${product.id}.${field} está vacío`));
    });
  });
});

test("los id son únicos y todas las fotos existen", () => {
  const products = loadProducts();
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  products
    .flatMap((p) => p.images)
    .forEach((src) => assert.ok(fs.existsSync(path.join(ROOT, src)), `falta ${src}`));
});

test("la vista previa usa URL absolutas y una imagen ligera que existe", () => {
  const html = read("index.html");
  const meta = (property) =>
    html.match(new RegExp(`<meta property="${property}" content="([^"]+)"`))?.[1];

  ["og:type", "og:site_name", "og:locale", "og:title", "og:description", "og:image:alt"].forEach(
    (property) => assert.ok(meta(property), `falta ${property}`)
  );
  assert.equal(meta("og:url"), SITE_URL);
  assert.ok(meta("og:image")?.startsWith(SITE_URL), "og:image debe ser una URL absoluta del sitio");
  assert.equal(meta("og:image:width"), "1200");
  assert.equal(meta("og:image:height"), "630");

  const image = path.join(ROOT, meta("og:image").slice(SITE_URL.length));
  assert.ok(fs.statSync(image).size < MAX_PREVIEW_BYTES, "la imagen pesa demasiado para WhatsApp");
});
