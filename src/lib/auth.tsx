'use client';
import { onAuthStateChanged, User } from 'firebase/auth';
import { createContext, useContext, useEffect, useState } from 'react';
import { auth, firebaseReady } from './firebase';
const AuthContext = createContext<{user:User|null; loading:boolean}>({user:null,loading:true});
export function AuthProvider({children}:{children:React.ReactNode}) { const [user,setUser]=useState<User|null>(null); const [loading,setLoading]=useState(true); useEffect(()=>{if(!firebaseReady){setLoading(false);return}try{return onAuthStateChanged(auth,u=>{setUser(u);setLoading(false)},()=>setLoading(false))}catch{setLoading(false)}},[]); return <AuthContext.Provider value={{user,loading}}>{children}</AuthContext.Provider>; }
export const useAuth=()=>useContext(AuthContext);
