'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function HomePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    try {
      const response = await axios.get('/api/user');
      setUser(response.data.user);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      toast({
        title: 'Berhasil!',
        description: 'Anda telah logout',
      });
      router.push('/login');
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error!',
        description: 'Gagal logout',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Dashboard</CardTitle>
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          </CardHeader>
          <CardContent>
            {user && (
              <div className="space-y-4">
                <p>Selamat datang, <span className="font-bold">{user.name}</span>!</p>
                <p>Email: {user.email}</p>
                <p>Status: <span className="text-green-600">Aktif</span></p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}