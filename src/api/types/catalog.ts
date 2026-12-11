export type CatalogService = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  categoryName: string;
  active: boolean;
};

export type CatalogCategory = {
  id: string;
  name: string;
  description: string;
  active: boolean;
  services?: CatalogService[];
};

export type CatalogCategoryDetails = {
  id: string;
  name: string;
  description: string;
  active: boolean;
  services: CatalogService[];
};

export type CatalogSkill = {
  id: string;
  categoryId: string;
  name: string;
  description: string | null;
  active: boolean;
};
