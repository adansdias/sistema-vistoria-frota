'use client';

import { useEffect, useState } from 'react';
import { RequireAuth } from '@/presentation/components/RequireAuth';
import { useAuth } from '@/presentation/hooks/useAuth';
import { api } from '@/infrastructure/http/api';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [inspections, setInspections] = useState([]);

  useEffect(() => {
    async function loadDashboard() {
      const [vehiclesResponse, inspectionsResponse] = await Promise.all([
        api.get('/vehicles'),
        api.get('/inspections'),
      ]);

      setVehicles(vehiclesResponse.data);
      setInspections(inspectionsResponse.data);
    }

    loadDashboard();
  }, []);

  return (
    <RequireAuth>
      <main className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white px-4 py-4">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Sistema de Vistoria</p>
              <h1 className="text-xl font-bold text-slate-950">Frota Municipal</h1>
            </div>
            <button
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
              onClick={logout}
              type="button"
            >
              Sair
            </button>
          </div>
        </header>

        <section className="mx-auto grid max-w-6xl gap-4 px-4 py-6 md:grid-cols-3">
          <article className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Usuario</p>
            <p className="mt-1 font-semibold text-slate-950">{user?.name}</p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Veiculos</p>
            <p className="mt-1 text-2xl font-bold text-slate-950">{vehicles.length}</p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Vistorias</p>
            <p className="mt-1 text-2xl font-bold text-slate-950">{inspections.length}</p>
          </article>
        </section>

        <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="text-lg font-bold text-slate-950">Veiculos cadastrados</h2>
            <div className="mt-4 space-y-3">
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="rounded-md border border-slate-100 p-3">
                  <p className="font-semibold text-slate-950">{vehicle.plate}</p>
                  <p className="text-sm text-slate-600">
                    {vehicle.brand} {vehicle.model}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="text-lg font-bold text-slate-950">Ultimas vistorias</h2>
            <div className="mt-4 space-y-3">
              {inspections.map((inspection) => (
                <div key={inspection.id} className="rounded-md border border-slate-100 p-3">
                  <p className="font-semibold text-slate-950">
                    {inspection.vehicle_plate || `Veiculo #${inspection.vehicleId}`}
                  </p>
                  <p className="text-sm text-slate-600">Resultado: {inspection.result}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </RequireAuth>
  );
}
