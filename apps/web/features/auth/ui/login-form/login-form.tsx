'use client';

import { type SubmitHandler, useForm } from 'react-hook-form';

import { schema, type FormFields } from './login-form.types';
import { Button } from '@repo/ui';
import { zodResolver } from '@hookform/resolvers/zod';

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({ resolver: zodResolver(schema) });

  const onSubmit: SubmitHandler<FormFields> = async data => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log(data);
      throw new Error('server offline');
    } catch {
      setError('root', {
        type: 'server',
        message: 'Unable to sign in. Please try again.',
      });
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      {errors.email && <div>{errors.email.message}</div>}
      <input {...register('email')} type='email' placeholder='Email' />
      {errors.password && <div>{errors.password.message}</div>}
      <input {...register('password')} type='password' placeholder='Password' />
      {errors.root && <div role='alert'>{errors.root.message}</div>}
      <Button disabled={isSubmitting} type='submit'>
        {isSubmitting ? 'Loading...' : 'Submit'}
      </Button>
    </form>
  );
};
