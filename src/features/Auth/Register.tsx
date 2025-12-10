"use client"

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { MailIcon, LockIcon, UserIcon } from 'lucide-react';
import { GoogleIcon, FacebookIcon, TwitterIcon } from '@/components/SocialIcons';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// 👇 ใช้ Field Component แบบใหม่
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { useAuth } from '@/contexts/AuthContext';

const registerSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  
  // 👇 เปลี่ยนชื่อ register จาก useAuth เป็น authRegister เพื่อไม่ให้ชนกับ useForm
  const { register: authRegister, socialLogin } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  // 👇 ดึง register และ formState มาใช้ตรงๆ
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setIsLoading(true);
      // เรียกใช้ authRegister ที่เปลี่ยนชื่อมา
      await authRegister(data.name, data.email, data.password);
      toast.success('Account created successfully! Please check your email to confirm your account.');
      router.push('/login');
    } catch (error: any) {
      console.error('Registration error:', error);
      
      if (error?.message?.includes('User already registered')) {
        toast.error('An account with this email already exists');
      } else if (error?.message?.includes('Password should be at least')) {
        toast.error('Password is too weak. Please use at least 6 characters');
      } else {
        toast.error(error?.message || 'Failed to create account. Please try again');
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
      console.error(`${provider} registration error:`, error);
      toast.error(error?.message || `Failed to register with ${provider}`);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-3xl font-bold">Create an Account</CardTitle>
          <CardDescription>
            Enter your information to create an account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* 👇 ใช้ handleSubmit ตรงๆ */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* Field: Name */}
            <Field>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="name"
                  placeholder="John Doe" 
                  className="pl-10" 
                  disabled={isLoading}
                  {...register("name")}
                  aria-invalid={!!errors.name}
                />
              </div>
              {errors.name && <FieldError>{errors.name.message}</FieldError>}
            </Field>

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
                  {...register("email")}
                  aria-invalid={!!errors.email}
                />
              </div>
              {errors.email && <FieldError>{errors.email.message}</FieldError>}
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
                  {...register("password")}
                  aria-invalid={!!errors.password}
                />
              </div>
              {errors.password && <FieldError>{errors.password.message}</FieldError>}
            </Field>

            {/* Field: Confirm Password */}
            <Field>
              <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
              <div className="relative">
                <LockIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="confirmPassword"
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10" 
                  disabled={isLoading}
                  {...register("confirmPassword")}
                  aria-invalid={!!errors.confirmPassword}
                />
              </div>
              {errors.confirmPassword && <FieldError>{errors.confirmPassword.message}</FieldError>}
            </Field>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Creating account...' : 'Create Account'}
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
          <div className="text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Sign in
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}