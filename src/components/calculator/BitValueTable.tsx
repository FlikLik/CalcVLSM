
export const BitValueTable = () => {
  const bits = [7, 6, 5, 4, 3, 2, 1, 0];
  const bitsinv = [0,1,2,3,4,5,6,7]
  
  const leftToRightAccumulated = [128, 192, 224, 240, 248, 252, 254, 255];
  
  const rightToLeftValues = [128, 64, 32, 16, 8, 4, 2, 1];

  return (
    <div className="bg-slate-800 text-slate-200 p-5 rounded-lg shadow-lg text-sm border border-slate-700">
      <h3 className="text-lg font-bold text-blue-400 mb-4 text-center border-b border-slate-600 pb-2">
        Referencia de Bits (1 Octeto)
      </h3>
      
      {}
      <div className="mb-6">
        <h4 className="font-semibold text-yellow-400 mb-2">Máscaras (Izquierda a Derecha →)</h4>
        <p className="text-xs text-slate-400 mb-2">Bits de Red encendidos de izq. a der.</p>
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-slate-700">
              {bitsinv.map(b => (
                <th key={`mask-bit-${b}`} className="p-1 border border-slate-600 text-slate-300 font-normal text-xs">Bit {b}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-slate-900/50">
              {leftToRightAccumulated.map((val, i) => (
                <td key={`mask-acc-${i}`} className="p-1 border border-slate-600 font-mono font-bold text-yellow-300" title="Sumatoria (Valor del octeto)">{val}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {}
      <div>
        <h4 className="font-semibold text-cyan-400 mb-2">Tamaño Bloque (← Derecha a Izquierda)</h4>
        <p className="text-xs text-slate-400 mb-2">Bits de Host disponibles de der. a izq.</p>
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-slate-700">
              {}
              {bits.map(b => (
                <th key={`host-bit-${b}`} className="p-1 border border-slate-600 text-slate-300 font-normal text-xs">Bit {b}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {}
               {rightToLeftValues.map((val, i) => (
                <td key={`host-val-${i}`} className="p-1 border border-slate-600 font-mono text-cyan-300">{val}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 p-3 bg-slate-700/50 rounded text-xs border border-slate-600">
        <p className="font-bold text-white mb-1">Regla de Oro VLSM:</p>
        <ul className="list-disc list-inside space-y-1 text-slate-300">
          <li>Tamaño de Bloque = <span className="font-mono text-cyan-300">2^n</span> (n = bits de host)</li>
          <li>Hosts Asignables = <span className="font-mono text-cyan-300">2^n - 2</span> (Red y Broadcast)</li>
        </ul>
      </div>
    </div>
  );
};