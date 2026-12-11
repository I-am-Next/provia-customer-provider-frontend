import type { CatalogCategoryDetails } from "@/api/types/catalog";

export const mockCategories: CatalogCategoryDetails[] = [
  {
    id: "cat-1",
    name: "Mechanical",
    description: "Mechanical services",
    active: true,
    services: [
      {
        id: "service-1",
        name: "Motor Repair",
        description: "Repair electric motors",
        categoryId: "cat-1",
        categoryName: "Mechanical",
        active: true,
      },
      {
        id: "service-2",
        name: "Generator Installation",
        description: "Install generators",
        categoryId: "cat-1",
        categoryName: "Mechanical",
        active: true,
      },
    ],
  },

  {
    id: "cat-2",
    name: "Electrical",
    description: "Electrical services",
    active: true,
    services: [
      {
        id: "service-3",
        name: "House Wiring",
        description: "Residential wiring",
        categoryId: "cat-2",
        categoryName: "Electrical",
        active: true,
      },
      {
        id: "service-4",
        name: "Solar Installation",
        description: "Solar panel installation",
        categoryId: "cat-2",
        categoryName: "Electrical",
        active: true,
      },
    ],
  },

  {
    id: "cat-3",
    name: "Plumbing",
    description: "Plumbing services",
    active: true,
    services: [
      {
        id: "service-5",
        name: "Pipe Repair",
        description: "Repair damaged pipes",
        categoryId: "cat-3",
        categoryName: "Plumbing",
        active: true,
      },
    ],
  },
];
