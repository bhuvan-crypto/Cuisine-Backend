export interface Item {
  id: string;
  name: string;
  price: number;
  tags: string[];
}


// Query interface for price range
export interface PriceQuery {
  gte: string; // using string because query params come as strings
  lte: string;
}

// Full query interface for items
export interface ItemQuery {
  price: PriceQuery;
}
