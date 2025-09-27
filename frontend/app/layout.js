import '../styles/globals.css'
import { ClerkProvider } from '@clerk/nextjs';
import ThemeProvider from '../components/ThemeProvider';

export const metadata = { title: 'DocShare' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <ThemeProvider>{children}</ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}