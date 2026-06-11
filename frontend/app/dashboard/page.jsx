'use client';

import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { RequireAuth } from '@/presentation/components/RequireAuth';
import { useAuth } from '@/presentation/hooks/useAuth';
import { VehicleService } from '@/application/services/VehicleService';
import { InspectionService } from '@/application/services/InspectionService';

const resultLabels = {
  approved: 'Aprovada',
  pending: 'Pendente',
  rejected: 'Reprovada',
};

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [inspections, setInspections] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [savingVehicle, setSavingVehicle] = useState(false);
  const [savingInspection, setSavingInspection] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  const vehicleForm = useForm({
    defaultValues: {
      plate: '',
      brand: '',
      model: '',
      year: '',
      department: '',
      status: 'active',
    },
  });

  const inspectionForm = useForm({
    defaultValues: {
      vehicleId: '',
      odometer: '',
      result: 'pending',
      notes: '',
    },
  });

  const loadDashboard = useCallback(async () => {
    try {
      setLoadingData(true);
      const [vehiclesData, inspectionsData] = await Promise.all([
        VehicleService.list(),
        InspectionService.list(),
      ]);

      setVehicles(vehiclesData);
      setInspections(inspectionsData);
    } catch {
      setError('Nao foi possivel carregar os dados do painel.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  async function handleCreateVehicle(data) {
    try {
      setError('');
      setFeedback('');
      setSavingVehicle(true);

      const vehicle = await VehicleService.create({
        ...data,
        plate: data.plate.toUpperCase(),
        year: data.year ? Number(data.year) : null,
      });

      setVehicles((currentVehicles) => [vehicle, ...currentVehicles]);
      vehicleForm.reset({
        plate: '',
        brand: '',
        model: '',
        year: '',
        department: '',
        status: 'active',
      });
      setFeedback('Veiculo cadastrado com sucesso.');
    } catch {
      setError('Nao foi possivel cadastrar o veiculo.');
    } finally {
      setSavingVehicle(false);
    }
  }

  async function handleCreateInspection(data) {
    try {
      setError('');
      setFeedback('');
      setSavingInspection(true);

      await InspectionService.create({
        ...data,
        vehicleId: Number(data.vehicleId),
        odometer: data.odometer ? Number(data.odometer) : null,
      });

      inspectionForm.reset({
        vehicleId: '',
        odometer: '',
        result: 'pending',
        notes: '',
      });
      await loadDashboard();
      setFeedback('Vistoria registrada com sucesso.');
    } catch {
      setError('Nao foi possivel registrar a vistoria.');
    } finally {
      setSavingInspection(false);
    }
  }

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

        {(feedback || error) && (
          <section className="mx-auto max-w-6xl px-4 pb-4">
            {feedback && (
              <p className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                {feedback}
              </p>
            )}
            {error && (
              <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}
          </section>
        )}

        <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-6 lg:grid-cols-2">
          <form
            className="rounded-lg border border-slate-200 bg-white p-4"
            onSubmit={vehicleForm.handleSubmit(handleCreateVehicle)}
          >
            <h2 className="text-lg font-bold text-slate-950">Cadastrar veiculo</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Placa</span>
                <input
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  placeholder="ABC1D23"
                  {...vehicleForm.register('plate', { required: true })}
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Marca</span>
                <input
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  {...vehicleForm.register('brand', { required: true })}
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Modelo</span>
                <input
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  {...vehicleForm.register('model', { required: true })}
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Ano</span>
                <input
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  min="1980"
                  type="number"
                  {...vehicleForm.register('year')}
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Secretaria</span>
                <input
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  {...vehicleForm.register('department')}
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Status</span>
                <select
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  {...vehicleForm.register('status')}
                >
                  <option value="active">Ativo</option>
                  <option value="maintenance">Manutencao</option>
                  <option value="inactive">Inativo</option>
                </select>
              </label>
            </div>
            <button
              className="mt-4 w-full rounded-md bg-brand px-4 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
              disabled={savingVehicle}
              type="submit"
            >
              {savingVehicle ? 'Salvando...' : 'Salvar veiculo'}
            </button>
          </form>

          <form
            className="rounded-lg border border-slate-200 bg-white p-4"
            onSubmit={inspectionForm.handleSubmit(handleCreateInspection)}
          >
            <h2 className="text-lg font-bold text-slate-950">Registrar vistoria</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Veiculo</span>
                <select
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  {...inspectionForm.register('vehicleId', { required: true })}
                >
                  <option value="">Selecione</option>
                  {vehicles.map((vehicle) => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.plate} - {vehicle.brand} {vehicle.model}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Hodometro</span>
                <input
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  min="0"
                  type="number"
                  {...inspectionForm.register('odometer')}
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Resultado</span>
                <select
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  {...inspectionForm.register('result')}
                >
                  <option value="approved">Aprovada</option>
                  <option value="pending">Pendente</option>
                  <option value="rejected">Reprovada</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Observacoes</span>
                <textarea
                  className="mt-1 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
                  {...inspectionForm.register('notes')}
                />
              </label>
            </div>
            <button
              className="mt-4 w-full rounded-md bg-brand px-4 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
              disabled={savingInspection || vehicles.length === 0}
              type="submit"
            >
              {savingInspection ? 'Salvando...' : 'Salvar vistoria'}
            </button>
          </form>
        </section>

        <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="text-lg font-bold text-slate-950">Veiculos cadastrados</h2>
            <div className="mt-4 space-y-3">
              {loadingData && <p className="text-sm text-slate-500">Carregando veiculos...</p>}
              {!loadingData && vehicles.length === 0 && (
                <p className="text-sm text-slate-500">Nenhum veiculo cadastrado.</p>
              )}
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="rounded-md border border-slate-100 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-slate-950">{vehicle.plate}</p>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                      {vehicle.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">
                    {vehicle.brand} {vehicle.model}
                  </p>
                  <p className="text-sm text-slate-500">
                    {[vehicle.year, vehicle.department].filter(Boolean).join(' - ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="text-lg font-bold text-slate-950">Ultimas vistorias</h2>
            <div className="mt-4 space-y-3">
              {loadingData && <p className="text-sm text-slate-500">Carregando vistorias...</p>}
              {!loadingData && inspections.length === 0 && (
                <p className="text-sm text-slate-500">Nenhuma vistoria registrada.</p>
              )}
              {inspections.map((inspection) => (
                <div key={inspection.id} className="rounded-md border border-slate-100 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-slate-950">
                      {inspection.vehicle_plate || `Veiculo #${inspection.vehicleId}`}
                    </p>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                      {resultLabels[inspection.result] || inspection.result}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">
                    Inspetor: {inspection.inspector_name || user?.name}
                  </p>
                  {inspection.odometer && (
                    <p className="text-sm text-slate-500">Hodometro: {inspection.odometer} km</p>
                  )}
                  {inspection.notes && (
                    <p className="mt-2 text-sm text-slate-600">{inspection.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </RequireAuth>
  );
}
