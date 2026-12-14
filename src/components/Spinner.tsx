// @flow
import * as React from "react";
export const Spinner = () => {
  return (
    <div className="dark:opacity-90 opacity-90 h-full w-full flex justify-center items-center">
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-green-500"></div>
      </div>
    </div>
  );
};
