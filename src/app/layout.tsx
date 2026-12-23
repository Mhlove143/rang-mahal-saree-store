import type { Metadata } from 'next';import './globals.css';import Providers from '@/components/Providers';import Header from '@/components/Header';import Footer from '@/components/Footer';
export const metadata:Metadata={title:'Rang Mahal | The Art of Elegance',description:'Discover timeless sarees for every beautiful occasion at Rang Mahal.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Providers><div className="announcement">A celebration of timeless tradition</div><Header/>{children}<Footer/></Providers></body></html>}
