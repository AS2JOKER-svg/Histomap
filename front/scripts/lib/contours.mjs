// Contours à l'envers des fonds de carte (scripts/build-map.mjs). d3-geo lit le sens d'un contour sur la sphère :
// parcouru à l'envers, un petit territoire désigne tout le reste du globe et masque les territoires dessinés avant
// lui (carte de 1492, ticket 113).
import { geoArea } from 'd3-geo'
import { feature } from 'topojson-client'

const HEMISPHERE = 2 * Math.PI // stéradians

/** Un anneau parcouru dans l'autre sens : ses arcs dans l'ordre inverse, chacun lu à rebours (complément ~i). */
const aRebours = (anneau) => anneau.map((arc) => ~arc).reverse()

/**
 * Redresse les polygones d'une topologie dont la surface dépasse un hémisphère : un contour extérieur doit entourer
 * moins d'un hémisphère, un trou est parcouru dans l'autre sens. Seules les références d'arcs des géométries fautives
 * changent (sur place) : ni les points ni les arcs, partagés avec les voisins, ne sont touchés.
 * Renvoie les noms des territoires redressés (liste vide : rien n'a changé).
 */
export function redresserContours(topo) {
  const surface = (anneaux) => geoArea(feature(topo, { type: 'Polygon', arcs: anneaux }))
  const redresses = []
  for (const geometrie of Object.values(topo.objects).flatMap((objet) => objet.geometries)) {
    const polygones = geometrie.type === 'Polygon' ? [geometrie.arcs] : geometrie.type === 'MultiPolygon' ? geometrie.arcs : []
    let redresse = false
    for (const anneaux of polygones) {
      if (surface(anneaux) <= HEMISPHERE) continue
      anneaux.forEach((anneau, i) => {
        const tropGrand = surface([anneau]) > HEMISPHERE
        if (tropGrand === (i === 0)) anneaux[i] = aRebours(anneau)
      })
      redresse = true
    }
    if (redresse) redresses.push(geometrie.properties?.NAME)
  }
  return redresses
}
