import items from "../data/seed.json";
import { Item, ItemQuery } from "../types/Item";

export const findAll = (query: ItemQuery): Item[] => {
  let results: Item[] = items;

  if (query.price.gte) {
    results = results.filter(i => i.price >= Number(query.price.gte));
  }
  if (query.price.lte) {
    results = results.filter(i => i.price <= Number(query.price.lte));
  }

  return results;
};

export const findById = (id: string): Item | undefined => {
  return items.find(i => i.id === id);
};
