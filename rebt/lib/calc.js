// Datos de la tabla 1 de la ITC-BT-19 (cobre, aire a 40 °C) y el dimensionado de un circuito.
export const SECS = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50];
// columna de la tabla 1 según método de instalación, aislamiento y conductores cargados
export const IZ = {
  B_PVC2: [15, 21, 27, 36, 50, 66, 84, 104, 125],      // col. 5
  B_PVC3: [13.5, 18.5, 24, 32, 44, 59, 77, 96, 117],   // col. 4
  B_XLPE2: [21, 29, 38, 49, 68, 91, 116, 144, 175],    // col. 9
  B_XLPE3: [18, 25, 34, 44, 60, 80, 106, 131, 159],    // col. 8
  B2_XLPE3: [16, 22, 30, 37, 52, 70, 88, 110, 133],    // col. 6
};
export const PIAS = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125];
export const GAMMA = { PVC: 48, XLPE: 44 };              // m/(Ω·mm²) a la temperatura de servicio

// st = { sys: 1 | 3, ins: 'PVC' | 'XLPE', pf, lim (%), P (W), L (m) }
export function sizeCircuit({ sys, ins, pf, lim, P, L }) {
  const U = sys === 3 ? 400 : 230;
  const Ib = sys === 3 ? P / (Math.sqrt(3) * U * pf) : P / (U * pf);
  const In = PIAS.find(a => a >= Ib) ?? null;
  const col = IZ[`B_${ins}${sys === 3 ? 3 : 2}`];
  const iIz = In == null ? -1 : col.findIndex(v => v >= In);
  const g = GAMMA[ins], e = lim / 100 * U;
  const k = sys === 3 ? Math.sqrt(3) : 2;
  const Sreq = k * L * Ib * pf / (g * e);
  const iDu = SECS.findIndex(s => s >= Sreq);
  const Siz = iIz >= 0 ? SECS[iIz] : null, Sdu = iDu >= 0 ? SECS[iDu] : null;
  let S = null, Iz = null, du = null, why = '';
  if (Siz != null && Sdu != null) {
    const i = Math.max(iIz, iDu);
    S = SECS[i]; Iz = col[i];
    du = k * L * Ib * pf / (g * S) / U * 100;
    why = iDu > iIz ? 'Manda la caída de tensión: el circuito es largo para su intensidad.' : iIz > iDu ? 'Manda la intensidad admisible: el cable tiene que aguantar el calibre del PIA.' : 'Las dos condiciones piden la misma sección.';
  } else why = 'La intensidad o la longitud salen de la tabla: hay que partir el circuito o subir de tensión.';
  return { Ib, In, Siz, Sdu, S, Iz, du, why };
}
