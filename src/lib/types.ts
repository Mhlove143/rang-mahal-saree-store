export type Product = { id: string; name: string; slug: string; description: string; price: number; compareAtPrice?: number; image: string; category: string; featured?: boolean; bestSeller?: boolean; newArrival?: boolean; active?: boolean; stock?: number; createdAt?: unknown };
export type Collection = { id: string; name: string; slug: string; image: string; description?: string; active?: boolean };
export type CartItem = { product: Product; quantity: number };
