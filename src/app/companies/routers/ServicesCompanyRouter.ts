
export const ServicesCompanyRouters = [
  {
    name: "Servicio",
    path: ":item/:serviceId/",
  },

  {
    name: "Historial",
    path: "history/:item/:service",
  },
];


export const DevicesServicesCompanyRouters = [
  {
    name: "Dispositivos",
    path: "services/:id/",
  },

  {
    name: "Historial",
    path: "history/:id/",
  },
];
