"use client";

import { useServiceStore } from "@/app/store/settings/services/servicesStore";
import { useEffect } from "react";
import { CreateServices } from "./components/create";
import { ServiceCard } from "./components/ServiceCard";

const ServicesPage = () => {
  const { services, fetchServices } = useServiceStore();

  useEffect(() => {
    void fetchServices({ page: 1 });
  }, [fetchServices]);

  
  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Servicios</h1>
        <CreateServices />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
       
    </div>
  );
};


export default ServicesPage;