import { Box, Typography, TextField, Button, Divider } from '@mui/material'
import { AuthLayout, PasswordField, GoogleAuthButton, AuthFooterLink } from '../../components/auth'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginFormData } from '../../validation/login.schema'

export function LoginPage() {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
  })

  const onSubmit = (data: LoginFormData) => {
    console.log('Login data:', data)
  }

  return (
    <AuthLayout>
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 1, color: '#1a1a1a' }}>
          Shalon ERP
        </Typography>
        <Typography variant="body2" sx={{ color: '#9ca3af' }}>
          Welcome back to your account
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mb: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: '#4b5563' }}>
          Email
        </Typography>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              variant="outlined"
              placeholder="enter your email"
              error={!!errors.email}
              helperText={errors.email?.message}
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
          )}
        />

        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: '#4b5563' }}>
          Password
        </Typography>
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <PasswordField
              {...field}
              fullWidth
              variant="outlined"
              placeholder="enter your password"
              error={!!errors.password}
              helperText={errors.password?.message}
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
          )}
        />

        <Typography
          variant="body2"
          sx={{ textAlign: 'right', mb: 2, color: '#6366f1', cursor: 'pointer', fontWeight: 500 }}
        >
          Forgot Password?
        </Typography>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={!isValid}
          sx={{
            mb: 3,
            py: 1.5,
            textTransform: 'none',
            bgcolor: '#6366f1',
            borderRadius: 2,
            '&:hover': {
              bgcolor: '#4f46e5',
            },
            '&:disabled': {
              bgcolor: '#9ca3af',
            },
          }}
        >
          Sign In
        </Button>
      </Box>

      <Divider sx={{ mb: 3 }}>
        <Typography variant="body2" sx={{ color: '#9ca3af' }}>
          OR
        </Typography>
      </Divider>

      <GoogleAuthButton />

      <Box sx={{ mt: 4 }}>
        <AuthFooterLink
          to="/register"
          text="Don't have an account? "
          linkText="Sign Up"
        />
      </Box>
    </AuthLayout>
  )
}
