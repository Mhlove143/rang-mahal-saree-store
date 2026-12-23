'use client';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db, firebaseReady } from './firebase';
import type { Product, Collection } from './types';
export async function getProducts(kind?:'bestSeller'|'newArrival') { if(!firebaseReady) return []; const s=await getDocs(query(collection(db,'products'),where('active','==',true),limit(24))); const all=s.docs.map(d=>({id:d.id,...d.data()} as Product)); return kind?all.filter((p:any)=>p[kind]===true).slice(0,8):all; }
export async function getCollections() { if(!firebaseReady) return []; const s=await getDocs(query(collection(db,'collections'),where('active','==',true),limit(12))); return s.docs.map(d=>({id:d.id,...d.data()} as Collection)); }
