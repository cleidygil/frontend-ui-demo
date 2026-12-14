import TablePagination from "@mui/material/TablePagination";
import React from "react";
type Props = {
  count: number;
  page: number;
  handleNextPage: (item: number) => void;
};

const PaginationComponent = ({
  count = 0,
  page = 0,
  handleNextPage,
}: Props) => {
  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    handleNextPage(newPage);
  };
  return (
    <div className="flex justify-between items-center mx-3">
      <span className="text-xs">Total items: {count}</span>
      <TablePagination
        component="div"
        rowsPerPageOptions={[10]}
        count={count}
        rowsPerPage={10}
        page={page}
        onPageChange={handleChangePage}
      />
    </div>
  );
};

export default PaginationComponent;
