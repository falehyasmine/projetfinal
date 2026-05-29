/**
 * GUIDE: Comment utiliser l'API Client
 * 
 * Ce guide montre comment utiliser les services API pour communiquer
 * avec le backend NestJS depuis le frontend Next.js
 */

// ============ Exemple 1: Authentification ============
import { authService } from '@/lib/api-services';

export async function handleLogin(email: string, password: string) {
  try {
    const response = await authService.login(email, password);
    console.log('Connecté:', response);
    return response;
  } catch (error) {
    console.error('Erreur de connexion:', error);
    throw error;
  }
}

// ============ Exemple 2: Récupérer les alertes ============
import { alertsService } from '@/lib/api-services';

export async function loadAlerts(statut?: string) {
  try {
    const alerts = await alertsService.list(statut);
    console.log('Alertes:', alerts);
    return alerts;
  } catch (error) {
    console.error('Erreur lors du chargement des alertes:', error);
    throw error;
  }
}

// ============ Exemple 3: Créer une alerte ============
export async function createAlert(alertData: any) {
  try {
    const response = await alertsService.create(alertData);
    console.log('Alerte créée:', response);
    return response;
  } catch (error) {
    console.error('Erreur lors de la création de l\'alerte:', error);
    throw error;
  }
}

// ============ Exemple 4: Acquitter une alerte ============
export async function acknowledgeAlert(alertId: string) {
  try {
    const response = await alertsService.acquitter(alertId);
    console.log('Alerte acquittée:', response);
    return response;
  } catch (error) {
    console.error('Erreur lors de l\'acquittement:', error);
    throw error;
  }
}

// ============ Exemple 5: Récupérer les capteurs ============
import { sensorsService } from '@/lib/api-services';

export async function getSensorData() {
  try {
    const data = await sensorsService.getLatest();
    console.log('Données capteurs (dernière):', data);
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des données:', error);
    throw error;
  }
}

// ============ Exemple 6: Dans un composant React ============
/*
'use client';

import { useEffect, useState } from 'react';
import { alertsService } from '@/lib/api-services';

export function AlertsList() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      const data = await alertsService.list();
      setAlerts(data);
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur: {error}</p>;

  return (
    <div>
      <h2>Alertes ({alerts.length})</h2>
      <ul>
        {alerts.map((alert: any) => (
          <li key={alert.id}>{alert.title}</li>
        ))}
      </ul>
    </div>
  );
}
*/

// ============ Points clés ============
/*
1. Le client API gère automatiquement:
   - Les URLs (ajoute /api/v1)
   - Les tokens JWT (depuis les cookies)
   - Les headers Content-Type
   - La gestion des erreurs
   - Les timeouts

2. Utilisable partout:
   - Composants React ('use client')
   - Route handlers (/app/api/*)
   - Server components
   - Server actions

3. Gestion d'erreur:
   - Les erreurs jouettent un message descriptif
   - Vérifie la propriété 'status' pour les codes HTTP
   - Affiche les messages du backend

4. Authentification:
   - Les tokens sont automatiquement envoyés depuis les cookies (sf_token)
   - Les routes protégées rejettent les requêtes sans token

5. Pour ajouter une route:
   - Ajouter dans API_ENDPOINTS dans api-config.ts
   - Ajouter la fonction dans api-services.ts
*/

// ============ Configuration CORS du Backend ============
/*
Le backend accepte les requêtes de:
- http://localhost:3001
- http://localhost:5173

Le CORS est configuré dans backend-andon/src/main.ts
*/
