import React, { FC, PropsWithChildren } from "react";

const UsersLayout: FC<PropsWithChildren> = ({ children }) => {
  return <div>{children}</div>;
};

export default UsersLayout;