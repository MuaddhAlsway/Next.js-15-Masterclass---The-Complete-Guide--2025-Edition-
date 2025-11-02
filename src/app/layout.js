// app/layout.js
export const metadata = {
  title: 'My Next.js App',
  description: 'A simple Next.js 13 App Router setup',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body
        style={{
          backgroundColor: 'lightblue',
          padding: '1rem',
        }}
      >
        <header>
          <p>Header</p>
        </header>

        <main>{children}</main>

        <footer
          style={{
            backgroundColor: 'lightblue',
            padding: '1rem',
          }}
        >
          <p>Footer</p>
        </footer>
      </body>
    </html>
  );
}
