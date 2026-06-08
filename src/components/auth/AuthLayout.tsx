import { Box, Container, Paper } from '@mui/material'
import { AuthIllustration } from './AuthIllustration'

interface AuthLayoutProps {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <Container maxWidth={false} disableGutters sx={{ width: '100vw' }}>
      <Box
        sx={{
          display: 'flex',
          minHeight: '100vh',
          width: '100%',
          flexDirection: { xs: 'column', md: 'row' },
        }}
      >
        {/* Left side - Illustration */}
        <Box
          sx={{
            flex: 1,
            display: { xs: 'none', md: 'flex' },
            bgcolor: '#f8f9ff',
            backgroundImage: `
              radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.05) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.05) 0%, transparent 50%)
            `,
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <AuthIllustration />
        </Box>

        {/* Right side - Form */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: { xs: 2, sm: 3, md: 4 },
            bgcolor: 'white',
          }}
        >
          <Box sx={{ width: '100%', maxWidth: 420 }}>
            {children}
          </Box>
        </Box>
      </Box>
    </Container>
  )
}
