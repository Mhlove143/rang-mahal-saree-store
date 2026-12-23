'use client';
import { AuthProvider } from '@/lib/auth';
import { createContext,useContext,useMemo,useState } from 'react';
import type { CartItem,Product } from '@/lib/types';
type CartCtx={items:CartItem[];add:(p:Product)=>void;remove:(id:string)=>void;setQty:(id:string,n:number)=>void;clear:()=>void;count:number;total:number};
const CartContext=createContext<CartCtx|null>(null);
export function useCart(){const c=useContext(CartContext);if(!c)throw new Error('CartProvider missing');return c}
export default function Providers({children}:{children:React.ReactNode}){const [items,setItems]=useState<CartItem[]>([]);const value=useMemo<CartCtx>(()=>({items,add:p=>setItems(old=>{const f=old.find(x=>x.product.id===p.id);return f?old.map(x=>x.product.id===p.id?{...x,quantity:x.quantity+1}:x):[...old,{product:p,quantity:1}]}),remove:id=>setItems(x=>x.filter(i=>i.product.id!==id)),setQty:(id,n)=>setItems(x=>x.map(i=>i.product.id===id?{...i,quantity:Math.max(1,n)}:i)),clear:()=>setItems([]),count:items.reduce((n,i)=>n+i.quantity,0),total:items.reduce((n,i)=>n+i.product.price*i.quantity,0)}),[items]);return <AuthProvider><CartContext.Provider value={value}>{children}</CartContext.Provider></AuthProvider>}
