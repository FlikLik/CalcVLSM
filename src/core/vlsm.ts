import type { SubnetRequirement, SubnetResult, CalculationStep, VLSMEngineOutput } from '../types/subnet';

export const getNetworkClass = (ip: string): 'A' | 'B' | 'C' | null => {
  const firstOctet = parseInt(ip.split('.')[0], 10);
  if (firstOctet >= 1 && firstOctet <= 126) return 'A';
  if (firstOctet >= 128 && firstOctet <= 191) return 'B';
  if (firstOctet >= 192 && firstOctet <= 223) return 'C';
  return null;
};

export const getClassCapacity = (networkClass: 'A' | 'B' | 'C'): number => {
  switch (networkClass) {
    case 'A': return 16777216; 
    case 'B': return 65536;    
    case 'C': return 256;      
  }
};

export const ipToInt = (ip: string): number => {
  return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
};

export const intToIp = (int: number): string => {
  return [(int >>> 24) & 255, (int >>> 16) & 255, (int >>> 8) & 255, int & 255].join('.');
};

export const calculateVLSM = (baseIp: string, requirements: SubnetRequirement[]): VLSMEngineOutput => {
  const steps: CalculationStep[] = [];
  const results: SubnetResult[] = [];
  
  const sortedReqs = [...requirements].sort((a, b) => b.neededHosts - a.neededHosts);
  let currentIpInt = ipToInt(baseIp);

  sortedReqs.forEach((req, index) => {
    const totalNeeded = req.neededHosts + 2; 
    
    let hostBits = 0;
    while (Math.pow(2, hostBits) < totalNeeded) {
      hostBits++;
    }
    
    const blockSize = Math.pow(2, hostBits);
    const allocatedHosts = blockSize - 2;
    const cidr = 32 - hostBits;
    const networkInt = currentIpInt;
    const broadcastInt = networkInt + blockSize - 1;
    const firstUsableInt = networkInt + 1;
    const gatewayInt = broadcastInt - 1;
    const lastUsableInt = req.isRouterLink ? (broadcastInt - 1) : (gatewayInt - 1);
    const maskInt = (0xFFFFFFFF << hostBits) >>> 0;
    
    results.push({
      id: req.id,
      name: req.name,
      neededHosts: req.neededHosts,
      allocatedHosts,
      cidr,
      subnetMask: intToIp(maskInt),
      networkAddress: intToIp(networkInt),
      firstUsable: intToIp(firstUsableInt),
      lastUsable: intToIp(lastUsableInt),
      gateway: req.isRouterLink ? null : intToIp(gatewayInt),
      broadcast: intToIp(broadcastInt)
    });

    steps.push({
      stepNumber: index + 1,
      description: `Subred '${req.name}': Máscara /${cidr}. Última IP utilizable: ${intToIp(lastUsableInt)}. Gateway asignado: ${req.isRouterLink ? 'N/A' : intToIp(gatewayInt)}.`
    });

    currentIpInt = broadcastInt + 1;
  });

  return { results, steps };
};