// One stroke weight and one grid, drawn to sit beside the arena's own icons.
const paths={
  combat:'M5 4l9 9M4 9l5-5M14 13l5 6M17 21l4-4M19 4l-9 9M20 9l-5-5M10 13l-5 6M3 17l4 4',
  farming:'M12 21V9M12 13c-5 0-7-2-7-6 4 0 7 2 7 6zM12 10c0-4 2-6 6-7 0 5-2 7-6 7zM5 21h14',
  breeding:'M12 3c4 0 7 6 7 10a7 7 0 0 1-14 0c0-4 3-10 7-10zM6 13l3-2 2 3 3-3 4 2',
  minigames:'M4 8h16v10H4zM8 11v4M6 13h4M15 12h.01M17.5 14.500h.01',
  events:'M5 5h14v15H5zM5 9h14M9 3v4M15 3v4M12 11.500l1 2 2 .3-1.500 1.500.4 2.200-1.900-1-1.900 1 .4-2.200L9 13.800l2-.3z',
  island:'M3 18c3-2 6-2 9 0s6 2 9 0M6 16c1-4 4-6 7-6 3 0 5 2 6 5M13 10V4M13 4c2-1 4 0 5 2M13 4c-2-1-4 0-5 2',
  progression:'M4 20h16M6 20v-5M11 20v-9M16 20V7M14 5l2-2 2 2',
  adventure:'M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14',
  abilities:'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z',
  ui:'M4 5h16v14H4zM4 9h16M8 13h4M8 16h7',
  experimental:'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8',
  home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',functions:'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8',
  assets:'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  inspiration:'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15.500 9h.01',more:'M5 7h14M5 12h14M5 17h14',
  star:'M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z'
}
export const names=Object.keys(paths)
export function glyph(name,extra=''){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path')
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','ico '+extra)
  p.setAttribute('d',paths[name]||paths.experimental);svg.append(p)
  return svg
}
