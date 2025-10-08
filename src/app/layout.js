// app/layout.js
export const metadata = {
  title: 'My Next.js App',
  description: 'A simple Next.js 13 App Router setup',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
