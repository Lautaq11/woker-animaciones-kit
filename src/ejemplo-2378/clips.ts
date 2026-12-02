import type React from "react";
import type { TxProps } from "../kit/types";
import { HANDLE } from "../kit/types";
import { C01, C02, C03, C04, C05, C06, C07, C08, C09 } from "./ClipsA";
import { C10, C11, C12, C13, C14, C15, C16, C17, C18 } from "./ClipsB";
import { C19, C20, C21, C22, C23, C24, C25, C26, C27 } from "./ClipsC";

const H = HANDLE;
// start = segundo en "2378 _ Intro - Ds - Broll.mp4"; dur incluye el handle de 2 s
export const V2378_CLIPS: { id: string; name: string; start: number; dur: number; C: React.FC<TxProps> }[] = [
  { id: "01", name: "Principal problema comision", start: 54.6, dur: 8.9 + H, C: C01 },
  { id: "02", name: "Escritorio 356 en cuotas", start: 67.7, dur: 13.1 + H, C: C02 },
  { id: "03", name: "La cuenta 98 124 134", start: 103.6, dur: 14.7 + H, C: C03 },
  { id: "04", name: "Misma confianza Mercado Pago 19", start: 118.3, dur: 31.0 + H, C: C04 },
  { id: "05", name: "Web 66 vs ML 124", start: 156.1, dur: 20.4 + H, C: C05 },
  { id: "06", name: "El envio dos opciones", start: 176.9, dur: 21.1 + H, C: C06 },
  { id: "07", name: "Falta la publicidad", start: 198.0, dur: 29.5 + H, C: C07 },
  { id: "08", name: "CAC igual que ML comision no es el problema", start: 227.5, dur: 26.8 + H, C: C08 },
  { id: "09", name: "Tres problemas cliente no es tuyo", start: 254.3, dur: 18.1 + H, C: C09 },
  { id: "10", name: "Walking pad clientes contentos", start: 276.6, dur: 24.3 + H, C: C10 },
  { id: "11", name: "Sin mail ni telefono segunda venta", start: 300.9, dur: 19.3 + H, C: C11 },
  { id: "12", name: "Es cliente de Mercado Libre", start: 320.2, dur: 12.0 + H, C: C12 },
  { id: "13", name: "Pixel y remarketing", start: 332.2, dur: 33.7 + H, C: C13 },
  { id: "14", name: "Problema 2 solo el que ya busca", start: 406.4, dur: 23.5 + H, C: C14 },
  { id: "15", name: "Productos de deseo anuncios", start: 439.6, dur: 22.0 + H, C: C15 },
  { id: "16", name: "Anuncio dolor de espalda", start: 461.7, dur: 26.6 + H, C: C16 },
  { id: "17", name: "Los que no buscan son mas", start: 488.4, dur: 20.8 + H, C: C17 },
  { id: "18", name: "Alumnos 24 h ML 3750", start: 523.8, dur: 9.1 + H, C: C18 },
  { id: "19", name: "Web 18000 x5 deseo", start: 535.2, dur: 7.5 + H, C: C19 },
  { id: "20", name: "Dia del Nino todo en juguetes", start: 542.9, dur: 6.9 + H, C: C20 },
  { id: "21", name: "El riesgo hasta Navidad", start: 551.8, dur: 9.7 + H, C: C21 },
  { id: "22", name: "Pum cuenta suspendida", start: 561.5, dur: 12.0 + H, C: C22 },
  { id: "23", name: "Ex socio y el ciclo de suspension", start: 573.6, dur: 24.8 + H, C: C23 },
  { id: "24", name: "Todo adentro de ML una plataforma", start: 598.5, dur: 25.5 + H, C: C24 },
  { id: "25", name: "Casa en el terreno del vecino", start: 624.1, dur: 5.8 + H, C: C25 },
  { id: "26", name: "Dos pilares no cerrar ML", start: 638.2, dur: 14.3 + H, C: C26 },
  { id: "27", name: "Cuando armo la web", start: 652.7, dur: 27.6 + H, C: C27 },
];
