"use client";

import React from "react";
import { Banks } from "../../interface/Banks";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  BadgeCheckIcon,
  ShieldCheck,
  ShieldOff,
  StoreIcon,
} from "lucide-react";
import { EditBank } from "./edit";
import { DeleteBanks } from "./delete";

type Props = {
  bank: Banks;
  reload: () => void;
};

export const CardBanks = ({ bank, reload }: Props) => {
  return (
    <Card className="max-w-full p-4 " key={bank.id}>
      <CardHeader className="justify-between">
        <div className="flex gap-5">
          {/* Reemplazar el Avatar con una imagen */}
          <Avatar className="rounded-full">
            <AvatarImage
              src="/img/isotipo_movil%20play.png"
              alt="@evilrabbit"
            />
            <AvatarFallback>MP</AvatarFallback>
          </Avatar>

          <div className="flex flex-col gap-1 items-start justify-center">
            <h4 className="text-small font-semibold leading-none text-default-600">
              {bank.name}
            </h4>
            <h4 className="text-small font-semibold leading-none text-default-600">
              {bank.acronym}
            </h4>
            <p className="text-small text-foreground/80 font-bold">
              {bank.code}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardFooter className="gap-3">
        {bank.associated ? (
          <Badge
            variant="secondary"
            className="bg-neutral-500 text-white dark:bg-neutral-600"
          >
            <StoreIcon />
            Asociado
          </Badge>
        ) : (
          <Badge
            variant="secondary"
            className="bg-green-500 text-white dark:bg-green-600"
          >
            <BadgeCheckIcon />
            Libre
          </Badge>
        )}
        {bank.available ? (
          <Badge
            variant="outline"
            className="border-green-500 text-green-600 dark:bg-green-600"
          >
            <ShieldCheck />
            Disponible
          </Badge>
        ) : (
          <Badge
            variant="destructive"
            color="bg-red-500 text-white dark:bg-red-600"
            className=""
          >
            <ShieldOff width={100} />
            No disponible
          </Badge>
        )}

        <div className="flex justify-end">
          <EditBank data={bank} />
          <DeleteBanks data={bank}  reload={reload}/>
        </div>
      </CardFooter>
    </Card>
  );
};
