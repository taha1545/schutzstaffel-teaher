'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { LoaderCircle } from 'lucide-react';
import { CheckServer } from '@/services/userService';

export default function Home() {
  //
  const router = useRouter();
  const [statusMessage, setStatusMessage] = useState('Connecting to server...');
  const [isChecking, setIsChecking] = useState(true);
  //
  const isMounted = useRef(true);

  useEffect(() => {
    const checkServerAndAuth = async () => {
      //
      const token = localStorage.getItem('token');
      //
      try {
        await CheckServer();
        if (!isMounted.current) return;
        // 
        if (token) {
          setStatusMessage('Authenticated. Redirecting...');
          router.replace('/dashboard');
        } else {
          setStatusMessage('Please login to continue.');
          router.replace('/auth');
        }
      } catch (error) {
        if (!isMounted.current) return;
        //
        if (error.response?.status === 401 || !token) {
          localStorage.removeItem('token');
          router.replace('/auth');
          return;
        }
        // 
        setStatusMessage('Server is waking up... this may take a moment.');
        //
        setTimeout(checkServerAndAuth, 3000);
      }
    };

    checkServerAndAuth();

    return () => {
      isMounted.current = false;
    };
  }, [router]);

  // 
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center gap-4 bg-background">
      <div className="relative flex items-center justify-center">
        <LoaderCircle className="animate-spin text-primary" size={48} />
      </div>
      <div className="text-center space-y-2">
        <p className="text-lg font-medium animate-pulse">{statusMessage}</p>
        <p className="text-sm text-muted-foreground">
          Waiting for backend response...
        </p>
      </div>
    </div>
  );
}