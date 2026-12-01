import { useState, useCallback, useMemo } from "react";
import type {
  SubnetRequirement,
  SubnetResult,
  CalculationStep,
} from "../types/subnet";
import { calculateVLSM, getNetworkClass, getClassCapacity } from "../core/vlsm";

export const useSubnetCalculator = () => {
  const [baseIp, setBaseIp] = useState<string>("192.168.0.0");
  const [requirements, setRequirements] = useState<SubnetRequirement[]>([]);
  const [results, setResults] = useState<SubnetResult[]>([]);
  const [steps, setSteps] = useState<CalculationStep[]>([]);
  const [error, setError] = useState<string | null>(null);

  const networkClass = useMemo(() => {
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    if (!ipRegex.test(baseIp)) return null;
    return getNetworkClass(baseIp);
  }, [baseIp]);

  const addRequirement = useCallback(() => {
    const newReq: SubnetRequirement = {
      id: crypto.randomUUID(),
      name: `Subred ${requirements.length + 1}`,
      neededHosts: 0,
      isRouterLink: false,
    };
    setRequirements((prev) => [...prev, newReq]);
  }, [requirements.length]);

  const updateRequirement = useCallback(
    (id: string, updates: Partial<SubnetRequirement>) => {
      setRequirements((prev) =>
        prev.map((req) => (req.id === id ? { ...req, ...updates } : req)),
      );
    },
    [],
  );
  const removeRequirement = useCallback((id: string) => {
    setRequirements((prev) => prev.filter((req) => req.id !== id));
  }, []);

  const calculate = useCallback(() => {
    if (!networkClass) {
      setError("Formato de IP base inválido . Use una red Clase A, B o C.");
      return;
    }

    if (requirements.length === 0) {
      setError("Agregue al menos una subred para calcular.");
      return;
    }

    const totalIpsRequired = requirements.reduce((acc, req) => {
      let hostBits = 0;
      while (Math.pow(2, hostBits) < req.neededHosts + 2) {
        hostBits++;
      }
      return acc + Math.pow(2, hostBits);
    }, 0);

    const maxCapacity = getClassCapacity(networkClass);

    if (totalIpsRequired > maxCapacity) {
      setError(
        `Error crítico: La suma de hosts requeridos necesita ${totalIpsRequired} direcciones en total (incluyendo dirección de red/gateway y broadcast). Esto supera el límite de una red Clase ${networkClass} que es de ${maxCapacity} direcciones.`,
      );
      setResults([]);
      setSteps([]);
      return;
    }

    try {
      setError(null);
      const output = calculateVLSM(baseIp, requirements);
      setResults(output.results);
      setSteps(output.steps);
    } catch (err) {
      setError("Ocurrió un error matemático en el cálculo." + err);
    }
  }, [baseIp, requirements, networkClass]);

  return {
    baseIp,
    setBaseIp,
    requirements,
    addRequirement,
    updateRequirement,
    removeRequirement,
    calculate,
    results,
    steps,
    error,
    networkClass,
  };
};
