/**
 * Placement sans collision des noms de civilisations sur la carte du monde.
 * Calcul pur en coordonnées d'écran : deux étiquettes gardées ne se chevauchent jamais,
 * et une étiquette posée sur une pastille de conflit est décalée verticalement (ou masquée si rien ne libère la place).
 */

/** Construit une boîte `{ x0, y0, x1, y1 }` centrée en `(x, y)`. */
export function boiteAutour(x, y, largeur, hauteur) {
  return {
    x0: x - largeur / 2,
    y0: y - hauteur / 2,
    x1: x + largeur / 2,
    y1: y + hauteur / 2,
  }
}

/** Vrai si deux boîtes se chevauchent ou sont séparées de moins de `marge` pixels. */
export function chevauche(a, b, marge = 0) {
  return a.x0 < b.x1 + marge && a.x1 + marge > b.x0 && a.y0 < b.y1 + marge && a.y1 + marge > b.y0
}

function decalerY(boite, dy) {
  return dy === 0 ? boite : { x0: boite.x0, y0: boite.y0 + dy, x1: boite.x1, y1: boite.y1 + dy }
}

function boiteValide(b) {
  return Boolean(b) && Number.isFinite(b.x0) && Number.isFinite(b.y0) && Number.isFinite(b.x1) && Number.isFinite(b.y1)
}

/**
 * Choisit les étiquettes à afficher et leur éventuel décalage vertical `dy` (en pixels d'écran).
 *
 * @param {Array<{ id: string, boite: { x0: number, y0: number, x1: number, y1: number }, aire?: number }>} etiquettes
 * @param {{
 *   pastilles?: Array<{ x0: number, y0: number, x1: number, y1: number }>,
 *   prioritaires?: Iterable<string>,
 *   marge?: number,
 *   decalageMax?: number,
 * }} [options]
 * @returns {Map<string, { dy: number, boite: { x0: number, y0: number, x1: number, y1: number } }>}
 */
export function placerEtiquettes(etiquettes, { pastilles = [], prioritaires = [], marge = 2, decalageMax = 28 } = {}) {
  const ordrePrio = [...new Set([...prioritaires].filter(Boolean))]
  const rangDe = (id) => {
    const i = ordrePrio.indexOf(id)
    return i === -1 ? 0 : ordrePrio.length - i
  }

  const pastillesValides = pastilles.filter(boiteValide)
  const triees = etiquettes
    .filter((e) => e && boiteValide(e.boite))
    .sort((a, b) => rangDe(b.id) - rangDe(a.id) || (b.aire ?? 0) - (a.aire ?? 0))

  const gardees = []
  const resultat = new Map()

  const libreDAutreNom = (b) => !gardees.some((g) => chevauche(b, g, marge))

  for (const e of triees) {
    const b0 = e.boite
    const surPastille = pastillesValides.some((p) => chevauche(b0, p, marge))

    if (!surPastille) {
      if (libreDAutreNom(b0)) {
        gardees.push(b0)
        resultat.set(e.id, { dy: 0, boite: b0 })
      }
      continue
    }

    // Décalage minimal vers le haut (sens < 0) ou vers le bas (sens > 0) pour dégager toutes les pastilles.
    const chercherDecalage = (sens) => {
      let dy = 0
      while (Math.abs(dy) <= decalageMax) {
        const b = decalerY(b0, dy)
        const touches = pastillesValides.filter((p) => chevauche(b, p, marge))
        if (!touches.length) return dy
        dy = sens < 0
          ? Math.min(...touches.map((p) => p.y0)) - marge - b0.y1
          : Math.max(...touches.map((p) => p.y1)) + marge - b0.y0
      }
      return null
    }

    const candidats = [chercherDecalage(-1), chercherDecalage(1)]
      .filter((dy) => dy !== null && Math.abs(dy) <= decalageMax)
      .sort((a, b) => Math.abs(a) - Math.abs(b))

    const dyChoisi = candidats.find((dy) => libreDAutreNom(decalerY(b0, dy)))
    if (dyChoisi !== undefined) {
      const b = decalerY(b0, dyChoisi)
      gardees.push(b)
      resultat.set(e.id, { dy: dyChoisi, boite: b })
    }
  }

  return resultat
}
