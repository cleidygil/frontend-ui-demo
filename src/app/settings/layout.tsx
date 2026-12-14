import React, { FC, PropsWithChildren } from "react";
import AdminLayout from "@/components/AdminLayout";

const SettingsLayout: FC<PropsWithChildren> = ({ children }) => {
  return <AdminLayout>{children}</AdminLayout>;
};

export default SettingsLayout;
