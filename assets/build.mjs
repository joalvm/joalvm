// Draws the header and the project cards of the profile, light and dark.
// Run: node assets/build.mjs  (writes the SVG files next to this script)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PHOTO = `data:image/jpeg;base64,${readFileSync(join(HERE, 'photo.jpg')).toString('base64')}`;

const SANS = "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Inter, Arial, sans-serif";
const MONO = "ui-monospace, 'SF Mono', 'Cascadia Code', 'JetBrains Mono', Consolas, monospace";

const THEMES = {
    light: {
        bg: '#ffffff',
        surface: '#f6f8fa',
        border: '#d0d7de',
        grid: '#d8dee4',
        text: '#1f2328',
        muted: '#59636e',
        faint: '#8c959f',
        accent: '#0f766e',
        accentSoft: '#ccfbf1',
        line: '#afb8c1',
    },
    dark: {
        bg: '#0d1117',
        surface: '#161b22',
        border: '#30363d',
        grid: '#21262d',
        text: '#f0f6fc',
        muted: '#9198a1',
        faint: '#656c76',
        accent: '#2dd4bf',
        accentSoft: '#0f3d3a',
        line: '#3d444d',
    },
};

const STATUS = {
    beta: { light: ['#0f766e', '#e6fffa'], dark: ['#2dd4bf', '#0f2f2c'] },
    released: { light: ['#1a7f37', '#dafbe1'], dark: ['#3fb950', '#12261e'] },
    restructuring: { light: ['#9a6700', '#fff8c5'], dark: ['#d29922', '#2b2111'] },
    design: { light: ['#6639ba', '#fbefff'], dark: ['#a371f7', '#231a35'] },
};

const PROJECTS = [
    {
        id: 'mandor',
        name: 'Mandor',
        status: 'beta',
        label: 'Public beta',
        lines: ['Local-first API clients for HTTP, GraphQL,', 'WebSocket and Socket.IO. Two desktop apps and a CLI.'],
        stack: ['TypeScript', 'Electron', 'React'],
    },
    {
        id: 'phpv',
        name: 'phpv',
        status: 'released',
        label: 'Released · v0.2.0',
        lines: ['The PHP version manager for Windows: official', 'builds, php.ini in layers, the right Composer.'],
        stack: ['Go', 'Windows', 'Scoop'],
    },
    {
        id: 'enhancr',
        name: 'enhancr',
        status: 'restructuring',
        label: 'Restructuring',
        lines: ['AI video enhancement on your own machine:', 'denoise, 2× upscale and frame interpolation.'],
        stack: ['TypeScript', 'Python', 'Desktop'],
    },
    {
        id: 'plano',
        name: 'Plano',
        status: 'design',
        label: 'In design',
        lines: ['Desktop relational database modeler: diagrams,', 'schema reading, DDL and migration scripts.'],
        stack: ['TypeScript', 'Rust', 'Desktop'],
    },
];

function grid(id, t, width, height) {
    return `
  <defs>
    <pattern id="${id}-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.1" fill="${t.grid}"/>
    </pattern>
    <linearGradient id="${id}-fade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.45" stop-color="#fff" stop-opacity="0.15"/>
      <stop offset="1" stop-color="#fff" stop-opacity="1"/>
    </linearGradient>
    <mask id="${id}-mask"><rect width="${width}" height="${height}" fill="url(#${id}-fade)"/></mask>
    <clipPath id="${id}-clip"><rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="16"/></clipPath>
  </defs>`;
}

/** A desktop window drawn in lines: a sidebar, a small diagram, and a prompt. */
function windowArt(t) {
    const x = 828;
    const y = 52;

    return `
  <g transform="translate(${x + 28} ${y - 18})" opacity="0.55">
    <rect width="360" height="216" rx="12" fill="${t.bg}" stroke="${t.line}"/>
  </g>
  <g transform="translate(${x} ${y})">
    <rect width="372" height="224" rx="12" fill="${t.surface}" stroke="${t.border}"/>
    <line x1="0" y1="34" x2="372" y2="34" stroke="${t.border}"/>
    <circle cx="20" cy="17" r="4.5" fill="${t.line}"/>
    <circle cx="36" cy="17" r="4.5" fill="${t.line}"/>
    <circle cx="52" cy="17" r="4.5" fill="${t.line}"/>
    <line x1="92" y1="34" x2="92" y2="224" stroke="${t.border}"/>
    <rect x="16" y="52" width="58" height="8" rx="4" fill="${t.accent}" opacity="0.85"/>
    <rect x="16" y="72" width="46" height="8" rx="4" fill="${t.line}"/>
    <rect x="16" y="92" width="54" height="8" rx="4" fill="${t.line}"/>
    <rect x="16" y="112" width="38" height="8" rx="4" fill="${t.line}"/>
    <g stroke="${t.line}" stroke-width="1.5" fill="none">
      <path d="M180 86 H214 V122 H244"/>
      <path d="M180 92 H198 V160 H244"/>
    </g>
    <rect x="110" y="62" width="70" height="52" rx="6" fill="${t.bg}" stroke="${t.accent}" stroke-width="1.5"/>
    <rect x="120" y="74" width="34" height="6" rx="3" fill="${t.accent}"/>
    <rect x="120" y="88" width="48" height="5" rx="2.5" fill="${t.line}"/>
    <rect x="120" y="99" width="40" height="5" rx="2.5" fill="${t.line}"/>
    <rect x="244" y="104" width="104" height="40" rx="6" fill="${t.bg}" stroke="${t.border}"/>
    <rect x="254" y="116" width="44" height="6" rx="3" fill="${t.muted}"/>
    <rect x="254" y="129" width="70" height="5" rx="2.5" fill="${t.line}"/>
    <rect x="244" y="150" width="104" height="22" rx="6" fill="${t.bg}" stroke="${t.border}"/>
    <rect x="254" y="158" width="58" height="6" rx="3" fill="${t.muted}"/>
    <line x1="92" y1="190" x2="372" y2="190" stroke="${t.border}"/>
    <text x="108" y="212" font-family="${MONO}" font-size="12.5" fill="${t.muted}"><tspan fill="${t.accent}">$</tspan> phpv use 8.5</text>
    <rect x="216" y="201" width="8" height="15" rx="1" fill="${t.accent}"/>
  </g>`;
}

function header(theme) {
    const t = THEMES[theme];
    const width = 1280;
    const height = 320;
    const meta = ['Lima, Perú', 'TypeScript · Go · Rust'];

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">Alejandro Vilchez — Software engineer building local-first desktop and developer tools</title>${grid('h', t, width, height)}
  <g clip-path="url(#h-clip)">
    <rect width="${width}" height="${height}" fill="${t.bg}"/>
    <rect width="${width}" height="${height}" fill="url(#h-dots)" mask="url(#h-mask)"/>
    ${windowArt(t)}
  </g>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="16" fill="none" stroke="${t.border}"/>
  <defs><clipPath id="h-photo"><circle cx="144" cy="160" r="72"/></clipPath></defs>
  <circle cx="144" cy="160" r="79" fill="none" stroke="${t.accent}" stroke-width="2"/>
  <image href="${PHOTO}" x="72" y="88" width="144" height="144" clip-path="url(#h-photo)" preserveAspectRatio="xMidYMid slice"/>
  <text x="256" y="136" font-family="${SANS}" font-size="56" font-weight="650" letter-spacing="-1.2" fill="${t.text}">Alejandro Vilchez</text>
  <text font-family="${SANS}" font-size="20" fill="${t.muted}">
    <tspan x="256" y="178">Software engineer. I build local-first desktop</tspan>
    <tspan x="256" y="204">and developer tools that run on your machine.</tspan>
  </text>
  <text x="256" y="246" font-family="${MONO}" font-size="14.5" fill="${t.faint}">${meta.join('   /   ')}</text>
</svg>
`;
}

function chips(stack, t) {
    let x = 32;

    return stack
        .map((name) => {
            const width = Math.round(name.length * 7.9 + 22);
            const chip = `<rect x="${x}" y="146" width="${width}" height="26" rx="13" fill="none" stroke="${t.border}"/>
    <text x="${x + width / 2}" y="163.5" text-anchor="middle" font-family="${MONO}" font-size="12.5" fill="${t.muted}">${name}</text>`;

            x += width + 8;

            return chip;
        })
        .join('\n    ');
}

function card(project, theme) {
    const t = THEMES[theme];
    const [ink, wash] = STATUS[project.status][theme];
    const width = 600;
    const height = 200;
    const pill = Math.round(project.label.length * 7.05 + 42);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">${project.name} — ${project.label}. ${project.lines.join(' ')}</title>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="14" fill="${t.bg}" stroke="${t.border}"/>
  <text x="32" y="58" font-family="${SANS}" font-size="27" font-weight="650" letter-spacing="-0.4" fill="${t.text}">${project.name}</text>
  <g transform="translate(${width - 32 - pill} 34)">
    <rect width="${pill}" height="28" rx="14" fill="${wash}"/>
    <circle cx="16" cy="14" r="4" fill="${ink}"/>
    <text x="28" y="19" font-family="${SANS}" font-size="13.5" font-weight="600" fill="${ink}">${project.label}</text>
  </g>
  <text font-family="${SANS}" font-size="16" fill="${t.muted}">
    <tspan x="32" y="98">${project.lines[0]}</tspan>
    <tspan x="32" y="122">${project.lines[1]}</tspan>
  </text>
    ${chips(project.stack, t)}
</svg>
`;
}

for (const theme of Object.keys(THEMES)) {
    writeFileSync(join(HERE, `header-${theme}.svg`), header(theme));

    for (const project of PROJECTS) {
        writeFileSync(join(HERE, `${project.id}-${theme}.svg`), card(project, theme));
    }
}
