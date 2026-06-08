import { Link } from 'react-router-dom'
import { Typography } from '@mui/material'

interface AuthFooterLinkProps {
  to: string
  text: string
  linkText: string
}

export function AuthFooterLink({ to, text, linkText }: AuthFooterLinkProps) {
  return (
    <Typography variant="body2" align="center" sx={{ color: '#9ca3af' }}>
      {text}{' '}
      <Link to={to} style={{ textDecoration: 'none', color: '#6366f1', fontWeight: 600 }}>
        {linkText}
      </Link>
    </Typography>
  )
}
