import React, { FC, PropsWithChildren } from "react";

const ListLayout: FC<PropsWithChildren> = ({ children }) => {
  return <div>{children}</div>;
};

export default ListLayout;