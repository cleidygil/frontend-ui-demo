// @flow
"use cliente";
import { Prices } from "@/app/settings/interface/Service";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader } from "@/components/ui/card";
import * as React from "react";
type Props = {
  price: Prices;
};
export const CardPrice = ({ price }: Props) => {
  return (
    <Card className="max-w-full p-4">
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
            <dd className="order-first text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
              {price.price}
            </dd>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};
