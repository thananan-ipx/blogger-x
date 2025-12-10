"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { MailIcon, LockIcon } from 'lucide-react';
import { GoogleIcon, FacebookIcon, TwitterIcon } from '@/components/SocialIcons';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldLabel, FieldError } from "@/components/ui/field"; 
import { useAuth } from '@/contexts/AuthContext';

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { login, socialLogin, hasRole } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  // 👇 ใช้ register และ formState: { errors } โดยตรง
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setIsLoading(true);
      await login(data.email, data.password);
      toast.success('Logged in successfully');
      
      if (hasRole('admin')) {
        router.push('/admin');
      } else {
        router.push('/admin/articles');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      
      if (error?.message?.includes('Invalid login credentials')) {
        toast.error('Invalid email or password');
      } else if (error?.message?.includes('Email not confirmed')) {
        toast.error('Please check your email and confirm your account');
      } else if (error?.message?.includes('Too many requests')) {
        toast.error('Too many login attempts. Please try again later');
      } else {
        toast.error(error?.message || 'Failed to login. Please try again');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'twitter') => {
    try {
      setIsLoading(true);
      await socialLogin(provider);
    } catch (error: any) {
      console.error(`${provider} login error:`, error);
      toast.error(error?.message || `Failed to login with ${provider}`);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-3xl font-bold">Sign In</CardTitle>
          <CardDescription>
            Enter your email and password to access your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* 👇 ใช้ handleSubmit ของ react-hook-form ตรงๆ */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* Field: Email */}
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <div className="relative">
                <MailIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="email"
                  type="email"
                  placeholder="name@example.com" 
                  className="pl-10" 
                  disabled={isLoading}
                  {...register("email")} // เชื่อม register ตรงนี้
                  aria-invalid={!!errors.email}
                />
              </div>
              {/* แสดง Error ถ้ามี */}
              {errors.email && (
                <FieldError>{errors.email.message}</FieldError>
              )}
            </Field>

            {/* Field: Password */}
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <div className="relative">
                <LockIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="password"
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10" 
                  disabled={isLoading}
                  {...register("password")} // เชื่อม register ตรงนี้
                  aria-invalid={!!errors.password}
                />
              </div>
               {/* แสดง Error ถ้ามี */}
               {errors.password && (
                <FieldError>{errors.password.message}</FieldError>
              )}
            </Field>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Button 
              variant="outline" 
              type="button" 
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
            >
              <GoogleIcon />
            </Button>
            <Button 
              variant="outline" 
              type="button" 
              onClick={() => handleSocialLogin('facebook')}
              disabled={isLoading}
            >
              <FacebookIcon className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              type="button" 
              onClick={() => handleSocialLogin('twitter')}
              disabled={isLoading}
            >
              <TwitterIcon className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <div className="text-center text-sm text-muted-foreground">
            Registration is currently disabled
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}