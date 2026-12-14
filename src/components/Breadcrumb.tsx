"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import React from "react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Menu } from "./MenuItems"; // Importar la interfaz compartida

type Props = {
  menus: Menu[];
};

const BreadCrumb = ({ menus }: Props) => {
  const pathname = usePathname();

  const normalizePath = (path: string = ''): string => {
    return `/${path.replace(/^\/|\/$/g, "")}`;
  };

  const findMatchingMenu = (currentPath: string, menuList: Menu[]): Menu | null => {
    let bestMatch: Menu | null = null;
    const normalizedCurrentPath = normalizePath(currentPath);

    const find = (menus: Menu[]) => {
      for (const menu of menus) {
        const menuPath = normalizePath(menu.patch);
        const matchesPath =
          menuPath !== "/" &&
          (normalizedCurrentPath === menuPath ||
            normalizedCurrentPath.startsWith(`${menuPath}/`));
        if (matchesPath) {
          if (!bestMatch || menuPath.length > normalizePath(bestMatch.patch).length) {
            bestMatch = menu;
          }
        }
        if (menu.children) {
          find(menu.children);
        }
      }
    };

    find(menuList);
    return bestMatch;
  };

  const breadcrumbs = [
    { patch: "/", name: "Inicio" },
    ...pathname.split("/")
      .filter(Boolean)
      .reduce<{ patch: string; name: string }[]>((acc, _, index, segments) => {
        const isCompanySubroute =
          segments[0] === "companies" &&
          segments[1] === "list" &&
          index > 2;
        if (isCompanySubroute) return acc;

        const currentPath = "/" + segments.slice(0, index + 1).join("/");
        const menuItem = findMatchingMenu(currentPath, menus);
        const isCompanyDetail =
          segments[0] === "companies" &&
          segments[1] === "list" &&
          index === 2;

        const lastAddedName = acc.length > 0 ? acc[acc.length - 1].name : "";
        const name = isCompanyDetail ? "Compañía" : menuItem?.name;

        if (name && name !== lastAddedName) {
          acc.push({
            patch: isCompanyDetail ? currentPath : menuItem?.patch || "#",
            name,
          });
        }
        return acc;
      }, []),
  ];

  if (breadcrumbs.length <= 1) return null;

  return (
    <div className="hidden md:flex items-center gap-4 flex-col p-4">
      <h2 className="text-2xl font-semibold">
        {breadcrumbs[breadcrumbs.length - 1].name}
      </h2>

      <Breadcrumb>
        <BreadcrumbList>
          {breadcrumbs.map((item, index) => (
            <div key={`${item.patch}-${item.name}`} className="flex items-center gap-2">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={item.patch || '#'}>{item.name}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
            </div>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};

export default BreadCrumb;