// src/App.tsx
import { useState } from 'react';
import { useSubnetCalculator } from './hooks/useSubnetCalculator';
import { ResultsTable } from './components/calculator/ResultsTable';
import { RouterConfigPanel } from './components/calculator/RouterConfigPanel';
import { BitValueTable } from './components/calculator/BitValueTable'; // <-- Importamos el panel lateral
import type { SubnetResult } from './types/subnet';

function App() {
  const {
    baseIp, setBaseIp, requirements, addRequirement, updateRequirement,
    removeRequirement, calculate, results, error, networkClass 
  } = useSubnetCalculator();

  const [selectedSubnet, setSelectedSubnet] = useState<SubnetResult | null>(null);

  const handleCalculate = () => {
    setSelectedSubnet(null); 
    calculate();
  };

  return (
    <div className="container mx-auto p-4 max-w-7xl"> {/* Ampliamos max-w-6xl a max-w-7xl para más espacio */}
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Calculadora VLSM Pro & Cisco Gen</h1>
      
      {/* IMPLEMENTACIÓN DE CSS GRID PARA EL LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* COLUMNA PRINCIPAL (Ocupa 3 de 4 columnas en pantallas grandes) */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* SECCIÓN 1: FORMULARIO DE ENTRADA */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            
            <div className="mb-6 flex items-end gap-4">
              <div>
                <label className="block text-sm font-bold mb-2 text-slate-700">Dirección de Red Base:</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="text" 
                    value={baseIp}
                    onChange={(e) => setBaseIp(e.target.value)}
                    placeholder="Ej: 192.168.0.0"
                    className="border border-slate-300 p-2 rounded w-64 font-mono text-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {networkClass && (
                    <span className={`px-3 py-1 rounded-full text-sm font-bold text-white shadow-sm
                      ${networkClass === 'A' ? 'bg-red-500' : ''}
                      ${networkClass === 'B' ? 'bg-blue-500' : ''}
                      ${networkClass === 'C' ? 'bg-green-500' : ''}
                    `}>
                      Red Clase {networkClass}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-4 flex justify-between items-center border-t border-slate-100 pt-4">
              <h3 className="text-lg font-bold text-slate-700">Requerimientos de Subredes</h3>
              <button 
                onClick={addRequirement}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition shadow-sm font-medium"
              >
                + Agregar Subred
              </button>
            </div>

            <div className="space-y-3">
              {requirements.map((req) => (
                <div key={req.id} className="flex gap-4 items-center bg-slate-50 p-3 rounded border border-slate-200 transition-colors hover:bg-slate-100">
                  <input 
                    type="text" 
                    value={req.name}
                    onChange={(e) => updateRequirement(req.id, { name: e.target.value })}
                    className="border border-slate-300 p-2 rounded flex-1 focus:outline-none focus:border-blue-500"
                    placeholder="Nombre de la subred (Ej: LAN Ventas)"
                  />
                  <input 
                    type="number" 
                    value={req.neededHosts || ''}
                    onChange={(e) => updateRequirement(req.id, { neededHosts: parseInt(e.target.value) || 0 })}
                    className="border border-slate-300 p-2 rounded w-32 focus:outline-none focus:border-blue-500"
                    placeholder="Hosts"
                    min="1"
                  />
                  <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-2 border border-slate-300 rounded hover:bg-slate-50 transition-colors">
                    <input 
                      type="checkbox" 
                      checked={req.isRouterLink}
                      onChange={(e) => updateRequirement(req.id, { isRouterLink: e.target.checked })}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-slate-700">Enlace Router (/30)</span>
                  </label>
                  <button 
                    onClick={() => removeRequirement(req.id)}
                    className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded transition-colors"
                    title="Eliminar Subred"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {error && (
              <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 font-medium rounded-r">
                {error}
              </div>
            )}

            <button 
              onClick={handleCalculate}
              className="mt-6 w-full bg-slate-800 text-white py-3 rounded-lg font-bold hover:bg-slate-900 transition text-lg shadow-md"
            >
              Ejecutar Cálculo VLSM
            </button>
          </div>

          {/* RESULTADOS */}
          <ResultsTable 
            results={results} 
            selectedSubnetId={selectedSubnet?.id || null}
            onSelectSubnet={setSelectedSubnet} 
          />
          
          {results.length > 0 && selectedSubnet && (
            <RouterConfigPanel 
              key={selectedSubnet.id} 
              selectedSubnet={selectedSubnet} 
            />
          )}
        </div>

        {/* COLUMNA LATERAL (Ocupa 1 de 4 columnas en pantallas grandes) */}
        <div className="lg:col-span-1">
          {/* El componente utiliza sticky para mantenerse visible al hacer scroll si la tabla es muy larga */}
          <div className="sticky top-4">
            <BitValueTable />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;