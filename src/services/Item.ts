import * as itemRepository from "../models/Item";
import { ItemQuery } from "../types/Item";

export const getAllItems = (query: ItemQuery) => {
  return itemRepository.findAll(query);
};

export const getItemById = (id: string) => {
  return itemRepository.findById(id);
};
