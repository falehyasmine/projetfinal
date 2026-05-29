/**
 * GUIDE DE MIGRATION: Utiliser le nouveau API Client
 * Comment convertir le code existant pour utiliser les nouveaux services
 */

// ============ AVANT: Utilisation directe de fetch ============
/*
// app/api/auth/login/route.ts (ancien code)

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    const response = await fetch('http://localhost:3000/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur' },
        { status: response.status }
      )
    }

    // ... traiter les cookies, etc
  } catch (error) {
    // ... gestion d'erreur
  }
}
*/

// ============ APRÈS: Utiliser le API client ============
/*
// hooks/useLoginForm.ts (nouveau code)

'use client';

import { authService } from '@/lib/api-services';
import { useState } from 'react';

export function useLoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      
      // ✨ Simple et centralisé!
      const response = await authService.login(email, password);
      
      return response;
    } catch (err: any) {
      const errorMsg = err.message || 'Erreur inconnue';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
*/

// ============ EXEMPLE 1: Alertes (avant → après) ============

// AVANT:
// async function getAlerts() {
//   try {
//     const token = getCookie('sf_token');
//     const response = await fetch('http://localhost:3000/api/v1/alerts', {
//       headers: {
//         'Authorization': `Bearer ${token}`
//       }
//     });
//     
//     if (!response.ok) throw new Error('Erreur');
//     return response.json();
//   } catch (error) {
//     throw error;
//   }
// }

// APRÈS:
/*
import { alertsService } from '@/lib/api-services';

async function getAlerts() {
  return await alertsService.list();
  // ✨ Le token JWT est géré automatiquement!
}
*/

// ============ EXEMPLE 2: Créer une alerte (avant → après) ============

// AVANT:
// async function createAlert(alertData) {
//   const token = getCookie('sf_token');
//   const response = await fetch('http://localhost:3000/api/v1/alerts', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${token}`
//     },
//     body: JSON.stringify(alertData)
//   });
//
//   if (!response.ok) {
//     const error = await response.json();
//     throw new Error(error.message);
//   }
//
//   return response.json();
// }

// APRÈS:
/*
import { alertsService } from '@/lib/api-services';

async function createAlert(alertData) {
  return await alertsService.create(alertData);
  // ✨ Tout est géré automatiquement!
}
*/

// ============ EXEMPLE 3: Dans un composant React ============

// AVANT:
/*
'use client';

import { useEffect, useState } from 'react';

export function AlertsList() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const token = document.cookie.split('; ').find(c => c.startsWith('sf_token='))?.split('=')[1];
        const response = await fetch('http://localhost:3000/api/v1/alerts', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) throw new Error('Erreur');
        const data = await response.json();
        setAlerts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAlerts();
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <ul>
      {alerts.map(alert => (
        <li key={alert.id}>{alert.titre}</li>
      ))}
    </ul>
  );
}
*/

// APRÈS:
/*
'use client';

import { useEffect, useState } from 'react';
import { alertsService } from '@/lib/api-services';

export function AlertsList() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    alertsService.list()
      .then(setAlerts)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <ul>
      {alerts.map(alert => (
        <li key={alert.id}>{alert.titre}</li>
      ))}
    </ul>
  );
}
*/

// ============ EXEMPLE 4: Variables d'environnement ============

// AVANT:
// const API_URL = 'http://localhost:3000'; // Hardcodé

// APRÈS:
// Dans .env.local:
// NEXT_PUBLIC_API_URL=http://localhost:3000

// Dans le code:
// import { API_BASE_URL } from '@/lib/api-config';
// console.log(API_BASE_URL); // http://localhost:3000

// ============ CHECKLIST DE MIGRATION ============

const checklist = [
  '[ ] Importer `authService` au lieu de `fetch` pour l\'auth',
  '[ ] Importer `alertsService` au lieu de `fetch` pour les alertes',
  '[ ] Importer `sensorsService` au lieu de `fetch` pour les capteurs',
  '[ ] Importer `usersService` au lieu de `fetch` pour les users',
  '[ ] Supprimer les appels `fetch` manuels vers `/api/v1/*`',
  '[ ] Supprimer les logiques de token JWT manuel',
  '[ ] Vérifier que NEXT_PUBLIC_API_URL est dans .env.local',
  '[ ] Tester toutes les routes de l\'application',
  '[ ] Documenter les nouveaux changements',
];

// ============ AVANTAGES DE LA MIGRATION ============

const benefits = `
✨ AVANTAGES:

1. 🔐 JWT transparent
   - Plus besoin de gérer les tokens manuellement
   - Automatique depuis les cookies

2. 📍 Centralisation
   - Un seul client pour toutes les requêtes
   - Facile de modifier le comportement global

3. 🚀 Maintenance
   - Moins de code à maintenir
   - Plus facile à tester

4. 💪 Résilience
   - Gestion d'erreur centralisée
   - Retry logic optionnelle
   - Cache optionnel

5. 📦 Réutilisabilité
   - Services prêts à l'emploi
   - Types TypeScript inclus

6. 🎯 Productivité
   - Moins de code boilerplate
   - Plus de temps pour les features
`;

// ============ QUESTIONS FRÉQUENTES ============

const faq = `
Q: Et si je dois appeler une route non documentée?
A: Ajouter dans api-config.ts et api-services.ts, ou utiliser apiClient.get/post directement

Q: Comment gérer les erreurs?
A: Les erreurs sont lancées, utiliser try/catch comme d'habitude

Q: Et les timeouts?
A: Configurables dans api-config.ts (TIMEOUT_DEFAULT, etc)

Q: Peut-on avoir du logging?
A: Oui! Activer avec enableApiLogging(true) depuis api-advanced.ts

Q: Cache possible?
A: Oui! Utiliser requestWithCache() depuis api-advanced.ts

Q: Retry automatique?
A: Oui! Utiliser requestWithRetry() depuis api-advanced.ts
`;
