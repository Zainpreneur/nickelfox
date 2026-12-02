import '@/styles/globals.css'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'

export const metadata = {
  title: 'Nickelfox – Sales Dashboard',
  description: 'Free MUI React Sales Dashboard converted to Next.js',
}

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={{ palette: { primary: { main: '#1976d2'} } }}>
          <CssBaseline>{children}</CssBaseline>
        </ThemeProvider>
      </body>
    </html>
  )
}
