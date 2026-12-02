import type { CSSProperties } from "react";
import type { Values } from "../../types";

export function lookOf(values: Values) {
  return {
    "--wide": `${values["width"]}px`,
    "--region": `${values["region"]}px`,
    "--city": `${values["city"]}px`,
    "--weight": values["weight"] === "bold" ? 600 : 500,
    "--words": `${values["words"]}px`,
  } as CSSProperties;
}
