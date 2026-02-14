export const metadata = {
  title: 'Snake of Love - A Special Game',
  description: 'A romantic Snake game with a special surprise',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
