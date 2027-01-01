/**
 * Mermaid "Mist Clearing" theme - see DESIGN.md, "Signature: Clearing Plate".
 *
 * A diagram floats on the mist field: warm-brown hairlines and ink labels,
 * with the golden leaf only on the one node that carries the point.
 * Every colour a diagram may use lives here; articles never write hex, they
 * opt into one of three hooks: `plain`, `external`, `highlight`.
 *
 * Diagram types without explicit tokens below (gantt, gitGraph, timeline)
 * inherit Mermaid's base values. Add their tokens here when such an article
 * lands, never in the article itself.
 */

const FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif';

// Twelve-series scale for radar, mindmap and friends: golden leaf, rust,
// bark and lichen, never a cool fourth hue.
const scale = (colors) =>
  Object.fromEntries(colors.map((color, i) => [`cScale${i}`, color]));
const scaleLabels = (color) =>
  Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`cScaleLabel${i}`, color]));

// Golden leaf, rust, bark and lichen: the Mistwood warm family.
const CHART_RAMP = {
  pie1: '#c88f2c',
  pie2: '#e0a83e',
  pie3: '#8b4a23',
  pie4: '#6f7c59',
  pie5: '#5a3e2a',
  pie6: '#9b6b1b',
};

const LIGHT_SCALE = [
  '#c88f2c',
  '#e0a83e',
  '#8b4a23',
  '#6f7c59',
  '#5a3e2a',
  '#9b6b1b',
  '#7a5a40',
  '#b0a58f',
  '#4b3321',
  '#c1b6a4',
  '#6f3c15',
  '#f0c56e',
];

// Every step must clear the sepia field: no oxblood or bark darks here,
// because Mermaid also paints subgraph edges and legends from this scale.
const DARK_SCALE = [
  '#ffb630',
  '#c68000',
  '#c9ad6a',
  '#d4c4a8',
  '#e99700',
  '#ffa601',
  '#d28800',
  '#f8e9c8',
  '#a36a00',
  '#8b6d52',
  '#766649',
  '#ffaa0d',
];

const light = {
  background: '#e8e3d8', // morning mist
  primaryColor: '#f2eee5', // clearing surface
  primaryBorderColor: '#7a5a40', // warm bark
  primaryTextColor: '#241b14', // ink
  secondaryColor: '#ece7dd',
  secondaryBorderColor: '#8a6a4a',
  secondaryTextColor: '#241b14',
  tertiaryColor: '#e8e3d8',
  tertiaryBorderColor: '#c1b6a4',
  tertiaryTextColor: '#241b14',
  mainBkg: '#f2eee5',
  nodeBorder: '#7a5a40',
  nodeTextColor: '#241b14',
  textColor: '#241b14',
  lineColor: '#7a5a40',
  defaultLinkColor: '#7a5a40',
  arrowheadColor: '#7a5a40',
  clusterBkg: 'transparent',
  clusterBorder: '#c1b6a4',
  titleColor: '#6f3c15', // rust: subgraph titles are headings
  edgeLabelBackground: '#e8e3d8',
  labelBackground: '#e8e3d8',
  noteBkgColor: '#f1ede4',
  noteBorderColor: '#c1b6a4',
  noteTextColor: '#241b14',
  errorBkgColor: 'rgba(180, 60, 40, 0.1)',
  errorTextColor: '#8b2520',
  actorBkg: '#f2eee5',
  actorBorder: '#7a5a40',
  actorTextColor: '#241b14',
  actorLineColor: '#c1b6a4',
  signalColor: '#7a5a40',
  signalTextColor: '#241b14',
  labelBoxBkgColor: '#f1ede4',
  labelBoxBorderColor: '#c1b6a4',
  labelTextColor: '#241b14',
  loopTextColor: '#241b14',
  activationBkgColor: '#e0d7c7',
  activationBorderColor: '#7a5a40',
  sequenceNumberColor: '#f2eee5',
  ...scale(LIGHT_SCALE),
  ...scaleLabels('#241b14'),
  // Radar style options are read from themeVariables, not from config.radar.
  radar: { axisColor: '#7a5a40', graticuleColor: '#c1b6a4', curveOpacity: 0.35 },
};

const dark = {
  background: '#170f00', // sepia dusk
  primaryColor: '#241a0a', // dusk lifted by ink warmth
  primaryBorderColor: '#c68000', // heading amber
  primaryTextColor: '#d4c4a8', // night parchment
  secondaryColor: '#2a2010',
  secondaryBorderColor: '#a36a00',
  secondaryTextColor: '#d4c4a8',
  tertiaryColor: '#1e1508',
  tertiaryBorderColor: '#5a4a2a',
  tertiaryTextColor: '#d4c4a8',
  mainBkg: '#241a0a',
  nodeBorder: '#c68000',
  nodeTextColor: '#d4c4a8',
  textColor: '#d4c4a8',
  lineColor: '#c68000',
  defaultLinkColor: '#c68000',
  arrowheadColor: '#c68000',
  clusterBkg: 'transparent',
  clusterBorder: '#5a4a2a',
  titleColor: '#c68000',
  edgeLabelBackground: '#170f00',
  labelBackground: '#170f00',
  noteBkgColor: '#2a2010',
  noteBorderColor: '#7a5c30',
  noteTextColor: '#d4c4a8',
  errorBkgColor: 'rgba(120, 40, 30, 0.3)',
  errorTextColor: '#e0a090',
  actorBkg: '#241a0a',
  actorBorder: '#c68000',
  actorTextColor: '#d4c4a8',
  actorLineColor: '#7a5c30',
  signalColor: '#c68000',
  signalTextColor: '#d4c4a8',
  labelBoxBkgColor: '#2a2010',
  labelBoxBorderColor: '#7a5c30',
  labelTextColor: '#d4c4a8',
  loopTextColor: '#d4c4a8',
  activationBkgColor: '#2a2010',
  activationBorderColor: '#c68000',
  sequenceNumberColor: '#170f00',
  ...scale(DARK_SCALE),
  ...scaleLabels('#d4c4a8'),
  radar: { axisColor: '#c68000', graticuleColor: '#5a4a2a', curveOpacity: 0.35 },
};

export function mermaidConfig(colorMode) {
  const themeVariables = colorMode === 'dark' ? dark : light;
  return {
    startOnLoad: false,
    theme: 'base',
    fontFamily: FONT_FAMILY,
    themeVariables: { ...themeVariables, ...CHART_RAMP, fontFamily: FONT_FAMILY, fontSize: '14px' },
    flowchart: {
      useMaxWidth: true,
      curve: 'basis',
      padding: 12,
      nodeSpacing: 40,
      rankSpacing: 45,
      htmlLabels: true,
    },
    sequence: { useMaxWidth: true, mirrorActors: false, messageAlign: 'center' },
    architecture: { useMaxWidth: true },
    mindmap: { useMaxWidth: true },
    pie: { useMaxWidth: true },
    radar: { useMaxWidth: true },
  };
}

const DIAGRAM_TYPES = [
  'flowchart',
  'sequence',
  'class',
  'state',
  'er',
  'gantt',
  'pie',
  'mindmap',
  'architecture',
  'gitGraph',
  'xychart',
  'radar',
  'treeView',
];

/**
 * Docusaurus fits diagrams to the content column. The editor preview pane and
 * the tech radar need the intrinsic size instead.
 */
export function withoutMaxWidth(config) {
  return Object.fromEntries(
    DIAGRAM_TYPES.map((type) => [type, { ...config[type], useMaxWidth: false }])
  );
}
