import { Department } from "./products";

export interface DepartmentInfo {
  slug: Department;
  label: string;
}

export const departments: DepartmentInfo[] = [
  { slug: "femme", label: "Femme" },
  { slug: "homme", label: "Homme" },
  { slug: "enfants", label: "Enfants" },
];

export function getDepartment(slug: string): DepartmentInfo | undefined {
  return departments.find((d) => d.slug === slug);
}
