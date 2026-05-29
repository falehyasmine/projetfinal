/**
 * Exemples de composants React utilisant l'API
 * À adapter selon vos besoins
 */

// ============ Exemple 1: Composant Alerts List ============
/*
'use client';

import { useEffect, useState } from 'react';
import { alertsService } from '@/lib/api-services';
import type { Alert, AlertStatus } from '@/lib/api-types';

export function AlertsList() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<AlertStatus>('NOUVEAU');

  useEffect(() => {
    loadAlerts();
  }, [filter]);

  async function loadAlerts() {
    try {
      setLoading(true);
      const data = await alertsService.list(filter);
      setAlerts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAcknowledge(id: string) {
    try {
      await alertsService.acquitter(id);
      setAlerts(alerts.map(a => 
        a.id === id ? { ...a, statut: 'ACQUITTE' } : a
      ));
    } catch (err: any) {
      alert(`Erreur: ${err.message}`);
    }
  }

  if (loading) return <div>Chargement...</div>;
  if (error) return <div className="error">Erreur: {error}</div>;

  return (
    <div>
      <h2>Alertes ({alerts.length})</h2>
      
      <select value={filter} onChange={e => setFilter(e.target.value as AlertStatus)}>
        <option value="NOUVEAU">Nouveau</option>
        <option value="ACQUITTE">Acquitté</option>
        <option value="EN_COURS">En cours</option>
        <option value="TERMINE">Terminé</option>
      </select>

      <ul>
        {alerts.map(alert => (
          <li key={alert.id}>
            <h3>{alert.titre}</h3>
            <p>{alert.description}</p>
            <p>Machine: {alert.machine}</p>
            <button onClick={() => handleAcknowledge(alert.id)}>
              Acquitter
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
*/

// ============ Exemple 2: Form Create Alert ============
/*
'use client';

import { useState } from 'react';
import { alertsService } from '@/lib/api-services';
import type { CreateAlertRequest } from '@/lib/api-types';

export function CreateAlertForm() {
  const [formData, setFormData] = useState<CreateAlertRequest>({
    titre: '',
    description: '',
    machine: '',
    type: 'VIBRATION',
    severite: 'MAJEURE',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);
      await alertsService.create(formData);
      setSuccess(true);
      setFormData({
        titre: '',
        description: '',
        machine: '',
        type: 'VIBRATION',
        severite: 'MAJEURE',
      });
      setTimeout(() => setSuccess(false), 3000);
    } catch (error: any) {
      alert(`Erreur: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre"
        value={formData.titre}
        onChange={e => setFormData({ ...formData, titre: e.target.value })}
        required
      />
      
      <textarea
        placeholder="Description"
        value={formData.description}
        onChange={e => setFormData({ ...formData, description: e.target.value })}
        required
      />

      <input
        type="text"
        placeholder="Machine"
        value={formData.machine}
        onChange={e => setFormData({ ...formData, machine: e.target.value })}
        required
      />

      <select
        value={formData.type}
        onChange={e => setFormData({ ...formData, type: e.target.value as any })}
      >
        <option value="VIBRATION">Vibration</option>
        <option value="TEMPERATURE">Température</option>
        <option value="VITESSE">Vitesse</option>
        <option value="AUTRE">Autre</option>
      </select>

      <select
        value={formData.severite}
        onChange={e => setFormData({ ...formData, severite: e.target.value as any })}
      >
        <option value="INFO">Info</option>
        <option value="MINEURE">Mineure</option>
        <option value="MAJEURE">Majeure</option>
        <option value="CRITIQUE">Critique</option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? 'Création...' : 'Créer'}
      </button>

      {success && <p className="success">Alerte créée!</p>}
    </form>
  );
}
*/

// ============ Exemple 3: Dashboard avec KPIs ============
/*
'use client';

import { useEffect, useState } from 'react';
import { alertsService } from '@/lib/api-services';
import type { AlertKPI } from '@/lib/api-types';

export function AlertDashboard() {
  const [kpis, setKpis] = useState<AlertKPI | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    alertsService.getKpis()
      .then(setKpis)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Chargement KPIs...</div>;
  if (!kpis) return <div>Pas de KPI</div>;

  return (
    <div className="kpi-grid">
      <div className="kpi-card">
        <h3>Total</h3>
        <p className="value">{kpis.total}</p>
      </div>
      
      <div className="kpi-card">
        <h3>Nouveau</h3>
        <p className="value">{kpis.nouveau}</p>
      </div>

      <div className="kpi-card highlight">
        <h3>Critique</h3>
        <p className="value danger">{kpis.severiteCritique}</p>
      </div>

      <div className="kpi-card">
        <h3>Tps moyen intervention</h3>
        <p className="value">{kpis.tpsMoyenIntervention}min</p>
      </div>

      <div className="kpi-card">
        <h3>Dernières 24h</h3>
        <p className="value">{kpis.derniers24h}</p>
      </div>
    </div>
  );
}
*/

// ============ Exemple 4: Composant Sensor Data ============
/*
'use client';

import { useEffect, useState } from 'react';
import { sensorsService } from '@/lib/api-services';
import type { SensorData } from '@/lib/api-types';

export function SensorDisplay({ machineName }: { machineName: string }) {
  const [sensorData, setSensorData] = useState<SensorData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      sensorsService.getByMachine(machineName)
        .then(data => {
          if (data.length > 0) {
            setSensorData(data[data.length - 1]); // dernière valeur
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }, 5000); // Rafraîchir chaque 5s

    return () => clearInterval(interval);
  }, [machineName]);

  if (loading) return <div>Chargement capteurs...</div>;
  if (!sensorData) return <div>Aucune donnée</div>;

  return (
    <div className="sensor-card">
      <h3>{sensorData.machine}</h3>
      <p>Type: {sensorData.type}</p>
      <p className="value">{sensorData.valeur} {sensorData.unite}</p>
      <p className="timestamp">
        {new Date(sensorData.timestamp).toLocaleString()}
      </p>
    </div>
  );
}
*/

// ============ Exemple 5: Avec React Query (optionnel) ============
/*
import { useQuery } from '@tanstack/react-query';
import { alertsService } from '@/lib/api-services';

export function AlertsWithQuery() {
  const { data: alerts, isLoading, error } = useQuery({
    queryKey: ['alerts'],
    queryFn: () => alertsService.list(),
    refetchInterval: 30000, // Rafraîchir chaque 30s
  });

  if (isLoading) return <div>Chargement...</div>;
  if (error) return <div>Erreur</div>;

  return (
    <ul>
      {alerts?.map(alert => (
        <li key={alert.id}>{alert.titre}</li>
      ))}
    </ul>
  );
}
*/

// ============ Exemple 6: Hook custom pour alertes ============
/*
import { useState, useEffect } from 'react';
import { alertsService } from '@/lib/api-services';
import type { Alert, AlertStatus } from '@/lib/api-types';

export function useAlerts(filter?: AlertStatus) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  async function refresh() {
    try {
      setLoading(true);
      const data = await alertsService.list(filter);
      setAlerts(data);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, [filter]);

  return { alerts, loading, error, refresh };
}

// Utilisation:
export function MyComponent() {
  const { alerts, loading } = useAlerts('NOUVEAU');
  
  return (
    <div>
      {loading ? 'Chargement...' : alerts.map(a => <div key={a.id}>{a.titre}</div>)}
    </div>
  );
}
*/
