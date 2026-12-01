// src/components/calculator/RouterConfigPanel.tsx
import { useState } from 'react';
import type { SubnetResult } from '../../types/subnet';

interface Props {
  selectedSubnet: SubnetResult | null;
}

export const RouterConfigPanel = ({ selectedSubnet }: Props) => {
  // NUEVO ESTADO: Guardamos la IP del siguiente salto o interfaz
  const [nextHop, setNextHop] = useState<string>('');

  if (!selectedSubnet) {
    return (
      <div className="mt-8 bg-slate-100 p-6 rounded-lg border border-slate-300 text-center text-slate-500 italic">
        Haz clic en una subred de la tabla para generar su configuración de enrutamiento (Cisco 1941).
      </div>
    );
  }

  const interfaceIp = selectedSubnet.gateway || selectedSubnet.firstUsable;

  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-lg shadow-lg text-gray-300 font-mono text-sm overflow-hidden">
      <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-2">
        <h2 className="text-xl font-bold text-green-400 font-sans">
          Cisco IOS CLI - {selectedSubnet.name}
        </h2>
        <span className="bg-slate-700 text-xs px-2 py-1 rounded font-sans">Router 1941</span>
      </div>

      <div className="space-y-6">
        {/* 1. Configuración de Interfaz */}
        <div>
          <p className="text-slate-400 mb-1 font-sans text-xs uppercase tracking-wider">1. Configurar Interfaz (Gateway)</p>
          <pre className="bg-black p-3 rounded border border-slate-700 overflow-x-auto text-green-300">
            <code>
{`Router> enable
Router# configure terminal
Router(config)# interface g0/0
Router(config-if)# description LAN-${selectedSubnet.name.replace(/\s+/g, '-')}
Router(config-if)# ip address ${interfaceIp} ${selectedSubnet.subnetMask}
Router(config-if)# no shutdown
Router(config-if)# exit`}
            </code>
          </pre>
        </div>

        {/* 2. Enrutamiento Estático */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-slate-400 mb-1 font-sans text-xs uppercase tracking-wider">2. Enrutamiento Estático (ip route)</p>
              <p className="text-xs text-slate-500 font-sans">
                Se configura en los <strong>OTROS</strong> routers para que sepan cómo llegar aquí.
              </p>
            </div>
            {/* NUEVO INPUT INTERACTIVO */}
            <div className="flex flex-col items-end">
              <label className="text-xs text-slate-400 font-sans mb-1">IP Siguiente Salto (o interfaz ej: g0/1):</label>
              <input 
                type="text" 
                value={nextHop}
                onChange={(e) => setNextHop(e.target.value)}
                placeholder="Ej: 10.0.0.2"
                className="bg-slate-800 border border-slate-600 rounded px-2 py-1 text-white font-mono text-sm focus:outline-none focus:border-yellow-500 transition-colors"
              />
            </div>
          </div>
          <pre className="bg-black p-3 rounded border border-slate-700 overflow-x-auto text-yellow-300">
            <code>
{/* Interpolamos el valor en tiempo real. Si está vacío, mostramos una advertencia visual */}
{`Router(config)# ip route ${selectedSubnet.networkAddress} ${selectedSubnet.subnetMask} ${nextHop || '[ESCRIBE_LA_IP_ARRIBA]'}`}
            </code>
          </pre>
        </div>

        {/* 3. Enrutamiento Dinámico RIPv2 */}
        <div>
          <p className="text-slate-400 mb-1 font-sans text-xs uppercase tracking-wider">3. Enrutamiento Dinámico (RIP v2)</p>
          <p className="text-xs text-slate-500 mb-2 font-sans">
            Comandos para anunciar esta red mediante RIP versión 2.
          </p>
          <pre className="bg-black p-3 rounded border border-slate-700 overflow-x-auto text-blue-300">
            <code>
{`Router(config)# router rip
Router(config-router)# version 2
Router(config-router)# network ${selectedSubnet.networkAddress}
Router(config-router)# exit`}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};