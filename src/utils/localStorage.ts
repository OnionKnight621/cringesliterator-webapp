import { memory } from "../App";

// localStorage is shared by every project on <user>.github.io, so namespace our keys.
const PREFIX = "cringesliterator:";

export const storeItem = (item: memory) => {
  localStorage.setItem(PREFIX + item.id, JSON.stringify(item));
};

export const deleteItem = (itemId: string) => {
  localStorage.removeItem(PREFIX + itemId);
};

export const getAllItems = () => {
  const allItems: memory[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)!;
    if (!key.startsWith(PREFIX)) continue;
    try {
      allItems.push(JSON.parse(localStorage.getItem(key)!));
    } catch {
      // corrupted entry, ignore
    }
  }

  return allItems;
};
