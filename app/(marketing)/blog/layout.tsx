export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      style={{
        padding: '40px',
        backgroundColor: '#f5f5f5',
        color: '#171717',
      }}
    >
      <h2 style={{ color: '#0070f3' }}>📚 Sección Blog</h2>
      {children}
    </div>
  )
}