// @flow
"use client";
import Loading from "@/components/Loading";
import { useServiceStore } from "@/app/store/settings/services/servicesStore";
import { useParams } from "next/navigation";
import * as React from "react";
import { CardPrice } from "./components/cardPrice";
import { Prices } from "../../interface/Service";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CreatePrice } from "./components/createPrice";

const ServiceID = () => {
  const params = useParams();
  const { id } = params;
  const { loading, serviceID, fetchPriceService } = useServiceStore();
  const [prices, setPrices] = React.useState<Prices[]>([]);

  // Cargar datos cuando `id` cambie
  React.useEffect(() => {
    if (id) {
      fetchPriceService(id.toString());
    }
  }, [id]);

  // Actualizar `prices` cuando `serviceID` cambie
  React.useEffect(() => {
    if (serviceID) {
      setPrices(serviceID.prices || []);
    }
  }, [serviceID]);

  
  return (
      <div>
      <Link href={`/settings/services`}>
        <ArrowLeft className="inline-block mx-4" /> Volver
      </Link>
      {loading ? (
        <Loading />
      ) : prices.length > 0 ? (
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Tarifas del Servicio
          </h2>
          <div className="flex justify-end items-center my-4">
          {serviceID && <CreatePrice data={serviceID} />}
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 my-4 text-center lg:grid-cols-3">
            {prices.map((price, idx) => (
              <CardPrice key={idx} price={price} />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center self-center my-4">
          No hay precios disponibles.
        </div>
      )}
    </div>
  );
};

export default ServiceID;
