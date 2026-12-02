// Props de cada clip: el mismo componente se renderiza en 3 versiones (con texto / sin texto / solo SFX).
export type TxProps = { text?: boolean; voice?: boolean; picture?: boolean; sfx?: boolean };
// Segundos extra al final de cada clip (handle) para que el editor tenga margen en Premiere.
export const HANDLE = 2;
