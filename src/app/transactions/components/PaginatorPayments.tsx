import { Pagination } from "@nextui-org/react";

interface Props {
  count: number;
  currentPage: number;
  totalPages: number;
  setPage: (page: number) => void;
}

export const PaginatorPayments = ({ 
  count, 
  currentPage,
  totalPages,
  setPage
}: Props) => {

  return (
    <div className="flex w-[100%] lg:justify-between justify-end items-end">
      <div className="lg:flex hidden pt-4">
        <p className="font-semibold text-base">Total de items {count}</p>
      </div>
      {count > 0 && (
        <Pagination
          isCompact
          showControls
          showShadow
          color="primary"
          size="lg"
          radius="full"
          page={currentPage}
          total={totalPages}
          onChange={setPage}
        />
      )}
    </div>
  );
};