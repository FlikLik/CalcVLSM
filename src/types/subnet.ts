export interface SubnetRequirement {
    id: string
    name: string
    neededHosts: number
    isRouterLink: boolean
}

export interface SubnetResult {
    id: string
    name: string
    neededHosts: number
    allocatedHosts: number
    cidr: number
    subnetMask: string
    networkAddress: string
    firstUsable: string
    lastUsable: string
    gateway: string | null
    broadcast: string
}

export interface CalculationStep {
    stepNumber: number
    description: string
}

export interface VLSMEngineOutput {
    results: SubnetResult[]
    steps: CalculationStep[]
    error?: string
}
