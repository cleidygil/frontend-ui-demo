"use client"

import { Services } from "../../interface/Service";
import { Badge } from "@/components/ui/badge";
import { HandCoinsIcon } from "lucide-react";
import Link from "next/link";
type Props = {
  data?: Services;
};

export const ShowPrices = ({ data }: Props) => {
  return (
    <div>
        <Badge  className="bg-white text-black" variant="outline" >
            <Link href={`/settings/services/${data?.id}`} className="flex items-center gap-x-2">
              <HandCoinsIcon className="size-5 text-black" />
            </Link>
        </Badge>
    </div>
  );
};
