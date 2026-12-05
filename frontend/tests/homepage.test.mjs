import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

const readSource = (path) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const homepage = readSource("app/page.tsx");
const layout = readSource("app/layout.tsx");
const resume = readSource("lib/resume.ts");
const header = readSource("components/shell/header.tsx");
const commandPalette = readSource("components/shell/command-palette-dialog.tsx");
const styles = readSource("app/globals.css");
const login = readSource("app/login/page.tsx");

test("homepage identifies the current role in both locales", () => {
  assert.match(resume, /en: "Forward Deployed Engineer at HappyRobot"/);
  assert.match(resume, /es: "Forward Deployed Engineer en HappyRobot"/);
});

test("homepage features Lapwise while standalone archived showcases remain available", () => {
  assert.match(homepage, /As an F1 nerd/);
  assert.match(homepage, /so I built Lapwise/);
  assert.match(homepage, /Explore Lapwise/);
  assert.match(homepage, /href="https:\/\/lapwise\.dev"/);
  assert.doesNotMatch(homepage, /<BrainProjectSection|<QuenoseteolvideProjectSection|ShowcaseLazy/);
  assert.ok(readSource("app/brain/examples/page.tsx"));
  assert.ok(readSource("app/quenoseteolvide/showcase/page.tsx"));
});

test("Interscope experience retains its technology history", () => {
  const currentRole = resume.slice(
    resume.indexOf('en: "AI Software Engineer"'),
    resume.indexOf('en: "Data Engineer"'),
  );
  assert.match(currentRole, /"FastAPI"/);
  assert.match(currentRole, /"LangGraph"/);
});

test("default and social metadata are recruiter-specific", () => {
  assert.match(layout, /default: "Cole Henry \| Forward Deployed Engineer"/);
  assert.match(layout, /Forward Deployed Engineer at HappyRobot/);
  assert.match(layout, /openGraph: \{/);
  assert.match(layout, /twitter: \{/);
  assert.match(layout, /card: "summary"/);
});

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const url = new URL(entry.name, directory);
    if (entry.isDirectory()) return sourceFiles(new URL(`${entry.name}/`, directory));
    return /\.(?:css|mjs|ts|tsx)$/.test(entry.name) ? [url] : [];
  });
}

test("frontend source contains no em dashes", () => {
  const emDash = String.fromCodePoint(0x2014);
  const roots = ["app/", "components/", "lib/", "tests/"].map(
    (path) => new URL(`../${path}`, import.meta.url),
  );
  const files = roots.flatMap(sourceFiles);
  files.push(new URL("../proxy.ts", import.meta.url));

  for (const file of files) {
    assert.equal(readFileSync(file, "utf8").includes(emDash), false, file.pathname);
  }
});

test("public navigation keeps admin sign-in inside the dropdown", () => {
  assert.match(header, /const isHome = pathname === "\/"/);
  assert.match(header, /isHome \? "hidden" : "hidden sm:flex"/);
  assert.match(header, /me \? \(/);
  assert.match(header, /href=\{googleLoginUrl\}[\s\S]*?Sign In \(Admin\)/);
  assert.match(header, /!s\.cambioHostOnly \|\| cambioHost/);
  assert.doesNotMatch(commandPalette, /googleLoginUrl|loginGoogle|<LogIn/);
  assert.doesNotMatch(readSource("lib/i18n/ui.ts"), /login:/);
});

test("Cambio has a distinct yellow navigation dot", () => {
  assert.match(
    header,
    /section\.slug === "cambio"[\s\S]*?bg-amber-400 ring-2 ring-amber-400\/20 dark:bg-amber-300/,
  );
  assert.doesNotMatch(header, /section\.slug === "cambio" &&/);
});

test("login page stays minimal and monochrome", () => {
  assert.match(login, /are you cole\? if not, good luck/);
  assert.match(login, /Sign in with Google/);
  assert.match(login, /back to home/);
  assert.doesNotMatch(login, /bg-grid|section-label|<svg/);
});

test("owner logout is available only in navigation menus", () => {
  assert.match(header, /<DropdownMenuItem[\s\S]*?logout\.mutate\(\)[\s\S]*?nav\.logout/);
  assert.match(commandPalette, /<CommandItem[\s\S]*?logout\.mutate\(\)[\s\S]*?p\.logout/);
  assert.doesNotMatch(header, /<Button[\s\S]*?nav\.logout/);
});

function hslToRgb([h, s, l]) {
  s /= 100;
  l /= 100;
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - chroma / 2;
  const [r, g, b] =
    h < 60
      ? [chroma, x, 0]
      : h < 120
        ? [x, chroma, 0]
        : h < 180
          ? [0, chroma, x]
          : h < 240
            ? [0, x, chroma]
            : h < 300
              ? [x, 0, chroma]
              : [chroma, 0, x];
  return [r + m, g + m, b + m];
}

function luminance(hsl) {
  return hslToRgb(hsl)
    .map((value) =>
      value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4,
    )
    .reduce(
      (sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index],
      0,
    );
}

function contrast(a, b) {
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function rootHsl(variable) {
  const root = styles.match(/:root \{([\s\S]*?)\n\}/)?.[1] ?? "";
  const match = root.match(
    new RegExp(`--${variable}:\\s*(\\d+)\\s+(\\d+)%\\s+(\\d+)%`),
  );
  assert.ok(match, `missing --${variable}`);
  return match.slice(1).map(Number);
}

test("light-mode display and functional blues meet contrast targets", () => {
  const background = luminance(rootHsl("bg"));
  const white = 1;
  const displayBlue = luminance(rootHsl("carolina"));
  const functionalBlue = luminance(rootHsl("accent"));

  assert.ok(contrast(displayBlue, background) >= 3);
  assert.ok(contrast(functionalBlue, background) >= 4.5);
  assert.ok(contrast(functionalBlue, white) >= 4.5);
});
