import React, { FC, PropsWithChildren } from "react";
import AdminLayout from "@/components/AdminLayout";

const DevicesLayout: FC<PropsWithChildren> = ({ children }) => {
  return <AdminLayout>{children}</AdminLayout>;
};

export default DevicesLayout;
