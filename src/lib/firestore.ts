'use client';
import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import { db } from './firebase';
import type { Product, Collection } from './types';
export async function getProducts(kind?:'bestSeller'|'newArrival') { let q = query(collection(db,'products'),where('active','==',true),orderBy('createdAt','desc'),limit(24)); if(kind==='bestSeller') q=query(collection(db,'products'),where('active','==',true),where('bestSeller','==',true),limit(8)); if(kind==='newArrival') q=query(collection(db,'products'),where('active','==',true),where('newArrival','==',true),limit(8)); const s=await getDocs(q); return s.docs.map(d=>({id:d.id,...d.data()} as Product)); }
export async function getCollections() { const s=await getDocs(query(collection(db,'collections'),where('active','==',true),limit(12))); return s.docs.map(d=>({id:d.id,...d.data()} as Collection)); }
