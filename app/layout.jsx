export const metadata = {
  title: 'Agentic App',
  description: 'Deployed by agent',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif',
        margin: 0,
        lineHeight: 1.5,
        color: '#0f172a',
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)'
      }}>
        {children}
      </body>
    </html>
  );
}
