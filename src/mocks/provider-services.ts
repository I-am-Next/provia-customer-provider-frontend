import type { ProviderService } from "@/api/types/provider-service";

export const mockProviderServices: ProviderService[] = [
  {
    id: "1",
    providerProfileId: "00000000-0000-0000-0000-000000000001",
    serviceItemId: "service-1",
    serviceName: "Motor Repair",
    serviceDescription: "Repair and maintenance of motors",
    categoryName: "Mechanical",
    price: 4500,
    active: true,
    createdAt: new Date().toISOString(),
    serviceMode: "ONSITE",
  },
  {
    id: "2",
    providerProfileId: "00000000-0000-0000-0000-000000000001",
    serviceItemId: "service-2",
    serviceName: "Electrical Installation",
    serviceDescription: "Residential wiring and installation",
    categoryName: "Electrical",
    price: 15000,
    active: true,
    createdAt: new Date().toISOString(),
    serviceMode: "ONSITE",
  },
];
