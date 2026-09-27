import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { AlertCircle } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-muted px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-warning-100">
          <AlertCircle className="h-8 w-8 text-warning-600" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          404
        </h1>
        <p className="mt-2 text-lg font-medium text-neutral-900">
          Page not found
        </p>
        <p className="mt-2 text-sm text-neutral-500">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <div className="mt-6 flex gap-4">
          <Button variant="outline" onClick={() => window.history.back()}>
            Go Back
          </Button>
          <Button onClick={() => window.location.href = '/dashboard'}>
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
