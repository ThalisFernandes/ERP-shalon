import { Box, Typography, TextField, Button, Divider } from '@mui/material'
import { AuthLayout, PasswordField, GoogleAuthButton, AuthFooterLink } from '../../components/auth'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterFormData } from '../../validation/register.schema'

export function RegisterPage() {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
  })

  const onSubmit = (data: RegisterFormData) => {
    console.log('Register data:', data)
  }

  return (
    <AuthLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 1, color: '#1a1a1a' }}>
          Join us Now!!
        </Typography>
        <Typography variant="body2" sx={{ color: '#9ca3af' }}>
          Let's Create your account
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mb: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: '#4b5563' }}>
          Full Name
        </Typography>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              variant="outlined"
              placeholder="enter your name"
              error={!!errors.name}
              helperText={errors.name?.message}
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
              placeholder="admin@gmail.com"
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
          Sign up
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
          to="/login"
          text="Already have an Account? "
          linkText="Sign In"
        />
      </Box>
    </AuthLayout>
  )
}
