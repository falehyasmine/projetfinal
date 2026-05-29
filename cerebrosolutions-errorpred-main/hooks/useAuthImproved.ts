/**
 * Hook useAuth amélioré utilisant le client API
 * Remplace le hook existant pour une meilleure intégration
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/api-services';
import { can, PERMISSIONS } from '@/lib/permissions';
import type { Role } from '@/lib/permissions';

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
  nom: string;
  prenom: string;
  poste: string | null;
  ligneAffectee: string | null;
}

export function useAuthImproved(
  requiredPermission?: keyof typeof PERMISSIONS.SUPER_ADMIN
) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      // Récupérer l'utilisateur depuis le cookie
      const cookieUser = document.cookie
        .split('; ')
        .find(c => c.startsWith('sf_user='))
        ?.split('=')[1];

      const stored = cookieUser ?? localStorage.getItem('sf_user');

      if (!stored) {
        router.push('/login');
        return;
      }

      try {
        const parsed = JSON.parse(
          decodeURIComponent(stored)
        ) as AuthUser;
        setUser(parsed);

        if (requiredPermission && !can(parsed.role, requiredPermission)) {
          router.push('/dashboard');
        }
      } catch {
        router.push('/login');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      localStorage.removeItem('sf_user');
      document.cookie =
        'sf_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      document.cookie =
        'sf_user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      window.location.href = '/login';
    } catch (err: any) {
      console.error('Erreur déconnexion:', err.message);
      // Force logout même si erreur
      window.location.href = '/login';
    }
  };

  const hasPermission = (
    permission: keyof typeof PERMISSIONS.SUPER_ADMIN
  ): boolean => {
    if (!user) return false;
    return can(user.role, permission);
  };

  return { 
    user, 
    loading, 
    error,
    can: hasPermission, 
    logout,
    refresh: checkAuth,
  };
}
