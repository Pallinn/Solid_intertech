import {data,productById,type ProductId} from "./content";
export const types=data.map(p=>p.id)
// Preview associations only. Replace these with the verified inventory before publishing.

const preview: Record<string, ProductId[]> = {
  EBARA: ["submersible","centrifugal"],
  KAWAMOTO: ["centrifugal"],
  LEO: ["submersible","centrifugal"],
  ShinMaywa: ["submersible","float"],
  TSURUMI: ["submersible","blower","centrifugal","float"],
  unknown: ["diffuser","media"],
};
export const brandKeys = Object.keys(preview);
export const catalog=Object.entries(preview).flatMap(([brand,ids])=>
  ids.map(type=>({...productById(type),brand,type})))
