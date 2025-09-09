import { Asset } from "contentful";

export type CategoryType = {
  id: number;
  name: string;
  link: string;
};
export type ProjectType = {
  id: number;
  title: string;
  description: string;
  date: string;
  task: string;
  categories: CategoryType[];
  metadata: Object;
  images: Array<Asset>;
  cover: Asset;
};
