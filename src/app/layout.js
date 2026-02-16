import './styles.css'
import React from 'react';
import Footer from '../components/Footer';

/** @type {import('next').Metadata} */
export const metadata = {
    title: 'ilan.my',
    description: 'Web site created with Next.js.',
    themecolor: '#000000',
  };


/**
 * @param {{ children: React.ReactNode }} props - The component props.
 * @returns {JSX.Element} The root layout element.
 */
export default function RootLayout({ children }) {
    return (
        <html lang="en">
  <head>
    {/*<meta name="theme-color" content="#000000" />*/}
    {/*<link href="./styles.css" rel="stylesheet" />*/}
  </head>
  <body className="min-h-screen flex flex-col">
    {/*<p>Root Layout - skeleton</p>*/}
  <div id="root" className="flex-grow">{children}</div>
  <footer className="text-sm text-gray-600 mt-8">
          <Footer/>
  </footer>
  </body>
</html>

    )
}