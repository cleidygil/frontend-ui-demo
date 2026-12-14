import { FC, PropsWithChildren } from "react";

 const LayoutWarehouse: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}   
export default LayoutWarehouse;