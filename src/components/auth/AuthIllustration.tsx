import { Box } from '@mui/material'

export function AuthIllustration() {
  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      {/* Decorative elements */}
      <Box
        sx={{
          position: 'absolute',
          width: 400,
          height: 400,
          border: '2px solid rgba(99, 102, 241, 0.2)',
          borderRadius: '50%',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 320,
          height: 320,
          border: '2px solid rgba(99, 102, 241, 0.3)',
          borderRadius: '50%',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 240,
          height: 240,
          border: '2px solid rgba(99, 102, 241, 0.4)',
          borderRadius: '50%',
        }}
      />

      {/* Phone mockup placeholder */}
      <Box
        sx={{
          width: 220,
          height: 440,
          bgcolor: 'white',
          borderRadius: 4,
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          border: '8px solid #1a1a1a',
          position: 'relative',
          zIndex: 1,
        }}
      />
    </Box>
  )
}
