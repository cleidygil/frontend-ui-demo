"use client";
import { 
  Card, 
  CardHeader, 
  CardBody, 
  CardFooter, 
} from "@nextui-org/react";
import React from "react";
import Chip from "@mui/material/Chip";

import { Services } from "../../interface/Service";
import { EditServices } from "./edit";
import { ConfigureService } from "./configure";
import { ChangeStatusServices } from "./changeStatus";
import { ShowPrices } from "./showPrices";
import Image from "next/image";
interface ServiceCardProps {
  service: Services;
  onDelete?: (serviceId: string) => void;
}

const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + "...";
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ 
  service, 
}) => {
 

  return (
    <>
      <Card className="w-full max-w-sm p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-200">
        <CardHeader className="flex justify-between items-start p-0 pb-2">
       <div className="w-12 h-12 rounded-full border-2 border-green-200 bg-green-100 p-2 flex items-center justify-center">
          <Image 
            src="/img/isotipo_movil_play.png"
            alt="MovilPlay Logo"
            width={32}
            height={32}
            className="rounded-full"
          />
        </div>
          <Chip
            color={service.active ? "success" : "error"}
            variant="outlined"
            size="small"
            label={service.active ? "Activo" : "Inactivo"}
            onClick={() => {}}
          />
        </CardHeader>

        <CardBody className="p-0 py-2 flex-grow">
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-lg text-gray-800 uppercase leading-tight">
              {service.name}
            </h4>
            <p className="text-sm text-gray-500 uppercase leading-relaxed min-h-[2.5rem]">
              {truncateText(service.description, 50)}
            </p>
            {/* <p className="text-sm font-semibold text-green-600">
              USD 1.00$
            </p> */}
          </div>
        </CardBody>

        <CardFooter className="p-0 pt-2 flex justify-end items-center">
        <div className="flex items-center gap-2">
            {/* Componentes con sus botones originales */}
            <EditServices data={service} />
            <ConfigureService data={service} />
            <ChangeStatusServices data={service} />
            <ShowPrices data={service} />
            
          </div>
        </CardFooter>
      </Card>
    </>
  );
};