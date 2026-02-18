'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  firstName: z.string().min(2, { message: 'First name must be at least 2 characters' }),
  lastName: z.string().min(2, { message: 'Last name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
  brandName: z.string().min(2, { message: 'Brand name must be at least 2 characters' }),
  brandSlug: z.string().min(2, { message: 'Slug must be at least 2 characters' }).regex(/^[a-z0-9-]+$/, { message: 'Slug must contain only lowercase letters, numbers, and hyphens' }),
});

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      brandName: '',
      brandSlug: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);

    try {
      // 1. Sign up the user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: {
            full_name: `${values.firstName} ${values.lastName}`,
          },
        },
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error('No user returned from signup');

      // 2. Create the Brand
      // Note: This might fail if the user is not authenticated yet (email confirmation), 
      // or if RLS policies prevent insertion.
      // Usually, we accept the user has been created, and maybe use a function or rely on a trigger.
      // For now, let's try inserting directly, assuming RLS allows authenticated users to create brands.
      // However, if email confirmation is required, the user won't be "signed in" immediately in some configs.
      // But typically signUp automatically signs in if confirmation is disabled or optional.

      const { error: brandError } = await supabase
        .from('brands')
        .insert({
          owner_user_id: authData.user.id,
          name: values.brandName,
          slug: values.brandSlug,
          status: 'pending', // or 'active' depending on logic
        });

      if (brandError) {
        console.error('Brand creation error:', brandError);
        // If brand creation fails, we might want to warn the user but they are technically signed up.
        // Or maybe rollback (hard with client-side auth).
        throw new Error('Failed to create brand profile: ' + brandError.message);
      }

      router.push('/dashboard');
      router.refresh();
      
    } catch (err: any) {
      console.error('Registration error:', err);
      setError(err.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid w-[350px] gap-6">
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">Register Brand</h1>
        <p className="text-balance text-muted-foreground">
          Create an account to manage your franchise brand
        </p>
      </div>
      <div className="grid gap-4">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <label htmlFor="firstName">First name</label>
              <input
                id="firstName"
                placeholder="Max"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...form.register('firstName')}
                disabled={loading}
              />
               {form.formState.errors.firstName && (
                <p className="text-xs text-red-500">{form.formState.errors.firstName.message}</p>
              )}
            </div>
            <div className="grid gap-2">
              <label htmlFor="lastName">Last name</label>
              <input
                id="lastName"
                placeholder="Robinson"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...form.register('lastName')}
                disabled={loading}
              />
              {form.formState.errors.lastName && (
                <p className="text-xs text-red-500">{form.formState.errors.lastName.message}</p>
              )}
            </div>
          </div>
          <div className="grid gap-2 mt-4">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="m@example.com"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...form.register('email')}
              disabled={loading}
            />
            {form.formState.errors.email && (
              <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>
            )}
          </div>
          <div className="grid gap-2 mt-4">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...form.register('password')}
              disabled={loading}
            />
            {form.formState.errors.password && (
              <p className="text-xs text-red-500">{form.formState.errors.password.message}</p>
            )}
          </div>
          
          <div className="border-t my-4"></div>
          
          <div className="grid gap-2">
            <label htmlFor="brandName">Brand Name</label>
            <input
              id="brandName"
              placeholder="My Coffee Shop"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...form.register('brandName')}
              disabled={loading}
              onChange={(e) => {
                form.setValue('brandName', e.target.value);
                // Simple slug generation
                const slug = e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                form.setValue('brandSlug', slug);
              }}
            />
            {form.formState.errors.brandName && (
              <p className="text-xs text-red-500">{form.formState.errors.brandName.message}</p>
            )}
          </div>
          <div className="grid gap-2 mt-4">
            <label htmlFor="brandSlug">Brand URL Slug</label>
            <div className="flex items-center">
                <span className="text-muted-foreground text-sm mr-2">brand.franchiseen.com/</span>
                <input
                id="brandSlug"
                placeholder="my-coffee-shop"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...form.register('brandSlug')}
                disabled={loading}
                />
            </div>
            {form.formState.errors.brandSlug && (
              <p className="text-xs text-red-500">{form.formState.errors.brandSlug.message}</p>
            )}
          </div>

          {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
          <Button type="submit" className="w-full mt-4" disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Create Account
          </Button>
        </form>
      </div>
      <div className="mt-4 text-center text-sm">
        Already have an account?{' '}
        <Link href="/login" className="underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
