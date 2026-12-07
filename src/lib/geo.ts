// Generado por scripts/gen_map.py — fronteras: johan/world.geo.json (Natural Earth, dominio público).
// Proyección equirectangular sencilla para el mapa ilustrativo del recorrido.

export const MAP_VIEWBOX = "0 0 1000 900";

export const SOUTH_AFRICA_PATHS: string[] = ["M 886.9 483.8 L 875.7 493.5 L 851.5 527.3 L 835.6 561.6 L 803.2 609.4 L 738.6 678.1 L 698.3 718.1 L 655.1 748.5 L 595.4 774.3 L 566.3 777.8 L 558.9 796.3 L 524.2 786.5 L 495.9 799.1 L 433.9 786.3 L 399.3 794.4 L 375.7 790.9 L 316.7 817.3 L 267.9 827.8 L 232.6 853.0 L 206.7 854.6 L 182.5 830.8 L 163.2 829.6 L 138.6 799.9 L 135.9 809.1 L 128.3 791.2 L 128.6 752.1 L 110.0 707.4 L 128.5 695.3 L 127.0 644.1 L 89.5 581.7 L 60.8 525.2 L 60.7 525.1 L 19.7 438.4 L 47.1 405.5 L 69.7 423.7 L 79.3 452.2 L 104.9 457.1 L 140.9 469.7 L 171.6 464.8 L 222.6 430.7 L 222.6 184.5 L 238.0 194.5 L 271.9 257.9 L 266.7 298.5 L 279.4 321.9 L 320.3 315.1 L 348.9 285.4 L 376.0 265.3 L 390.0 233.4 L 417.8 217.9 L 441.9 226.0 L 469.2 244.7 L 515.7 248.0 L 552.3 232.5 L 558.0 211.7 L 568.1 179.8 L 599.2 174.4 L 616.4 149.4 L 635.4 105.0 L 686.7 55.2 L 767.6 6.1 L 790.8 6.8 L 818.5 18.1 L 837.7 10.1 L 868.1 16.8 L 895.5 110.6 L 910.3 158.0 L 900.1 232.3 L 905.0 256.2 L 876.2 244.0 L 859.7 248.8 L 854.3 268.2 L 838.7 293.2 L 839.2 316.3 L 873.3 352.4 L 906.7 345.2 L 918.4 315.6 L 961.7 316.1 L 947.4 364.7 L 940.7 420.1 L 925.9 450.2 L 886.9 483.8 Z"];

export const LESOTHO_PATHS: string[] = ["M 741.6 463.7 L 761.4 483.8 L 743.9 516.3 L 734.2 538.0 L 702.3 548.4 L 691.8 569.7 L 671.4 576.3 L 628.5 525.1 L 659.0 482.8 L 690.0 456.8 L 716.7 443.2 L 741.6 463.7 Z"];

const LNG0 = 16.0;
const LNG1 = 33.5;
const LAT_TOP = -22.0;
const LAT_BOTTOM = -35.5;

/** Convierte coordenadas geográficas reales a puntos del SVG. */
export function projectPoint(lng: number, lat: number): { x: number; y: number } {
  const x = ((lng - LNG0) / (LNG1 - LNG0)) * 1000;
  const y = ((lat - LAT_TOP) / (LAT_BOTTOM - LAT_TOP)) * 900;
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}
