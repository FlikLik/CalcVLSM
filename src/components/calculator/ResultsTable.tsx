import type { SubnetResult } from '../../types/subnet';

interface Props {
  results: SubnetResult[];
  selectedSubnetId: string | null;
  onSelectSubnet: (subnet: SubnetResult) => void;
}

export const ResultsTable = ({ results, selectedSubnetId, onSelectSubnet }: Props) => {
  if (results.length === 0) return null;

  return (
    <div className="overflow-x-auto mt-8">
      <h2 className="text-xl font-bold mb-4">Resultados (Clic en una fila para ver configuración)</h2>
      <table className="min-w-full bg-white border border-gray-200 shadow-sm rounded-lg overflow-hidden cursor-pointer">
        <thead className="bg-slate-800 text-white">
          <tr>
            <th className="py-3 px-4 text-left font-semibold">Nombre</th>
            <th className="py-3 px-4 text-center font-semibold">Hosts</th>
            <th className="py-3 px-4 text-center font-semibold">Máscara (CIDR)</th>
            <th className="py-3 px-4 text-center font-semibold">Dirección Red</th>
            <th className="py-3 px-4 text-center font-semibold">Primera Utilizable</th>
            <th className="py-3 px-4 text-center font-semibold">Última Utilizable</th>
            <th className="py-3 px-4 text-center font-semibold text-green-300">Gateway</th>
            <th className="py-3 px-4 text-center font-semibold text-purple-300">Broadcast</th>
          </tr>
        </thead>
        <tbody>
          {results.map((subnet, index) => {
            const isSelected = subnet.id === selectedSubnetId;
            
            return (
              <tr 
                key={subnet.id} 
                onClick={() => onSelectSubnet(subnet)}
                className={`transition-colors duration-200 hover:bg-blue-100 ${
                  isSelected ? 'bg-blue-50 border-l-4 border-blue-500' : index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                }`}
              >
                <td className="py-3 px-4 border-b font-medium">{subnet.name}</td>
                <td className="py-3 px-4 border-b text-center">{subnet.neededHosts} / {subnet.allocatedHosts}</td>
                <td className="py-3 px-4 border-b text-center text-gray-600">{subnet.subnetMask} (/{subnet.cidr})</td>
                <td className="py-3 px-4 border-b text-center font-mono font-bold text-blue-700">{subnet.networkAddress}</td>
                <td className="py-3 px-4 border-b text-center font-mono text-gray-700">{subnet.firstUsable}</td>
                <td className="py-3 px-4 border-b text-center font-mono text-gray-700">{subnet.lastUsable}</td>
                <td className="py-3 px-4 border-b text-center font-mono font-bold text-green-700 bg-green-50/30">
                  {subnet.gateway ? subnet.gateway : <span className="text-gray-400 font-normal italic">N/A (Router)</span>}
                </td>
                <td className="py-3 px-4 border-b text-center font-mono font-bold text-purple-700">{subnet.broadcast}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};