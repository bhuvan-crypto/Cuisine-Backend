import { Request, Response } from "express";
import * as itemService from "../services/Item";
import { ParsedQs } from "qs";
import { ItemQuery } from "../types/Item";

export const getAllItems = (req: Request, res: Response) => {
  const query = req.query as ParsedQs & ItemQuery;
  const items = itemService.getAllItems(query);
  res.json(items);
};

export const getItemById = (req: Request, res: Response) => {
  const item = itemService.getItemById(req.params.id);
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: "Item not found" });
  }
};
