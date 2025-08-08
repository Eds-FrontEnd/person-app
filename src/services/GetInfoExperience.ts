import { InfoTechsExperience } from "../api/InfoTechsExperience";
import { ITechsExperience } from "../models/modelTechInfo";

export function GetInfoExperience(): Promise<ITechsExperience[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(InfoTechsExperience);
    }, 500); 
  });
}