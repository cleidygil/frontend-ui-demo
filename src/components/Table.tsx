import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Spinner } from "./Spinner";
export type valueType<TRow extends object = object> = {
  name: string;
  value:
    | string
    | { bivarianceHack(item: TRow): React.JSX.Element | React.ReactNode | string | number }["bivarianceHack"];
};

interface Props<TRow extends object> {
  columns: valueType<TRow>[];
  data: TRow[];
  Paginator?: React.ReactNode;
  isLoading: boolean;
  page?: number;
  pages?: number;
  setPage?: (page: number) => void;
} 

const TableComponent = <TRow extends object>({
  columns,
  data = [],
  isLoading,
  Paginator,
}: Props<TRow>) => {
  const setValueTableCell = (item: TRow & { id?: string | number }) => {
    return (
      <TableRow key={item.id ?? JSON.stringify(item)}>
        {columns.map((resp: valueType<TRow>, i) => (
          <TableCell
            className="my-4 text-neutral-500 dark:text-white"
            key={resp?.name ?? i}
          >
            {typeof resp.value === "string"
              ? String(Reflect.get(item, resp.value) ?? "")
              : resp.value(item)}
          </TableCell>
        ))}
      </TableRow>
    );
  };
  return (
    <>
      <Table>
        <TableHeader className=" bg-green-600 hover:bg-green-700 text-white">
          <TableRow>
            {columns.map((column: valueType<TRow>, i) => (
              <TableHead
                className="font-semibold uppercase"
                key={!column ? i : column.name}
                align={column.name === "Acción" ? "center" : "left"}
              >
                <span className="text-white">{column.name}</span>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={columns.length} align="center">
               <Spinner />
              </TableCell>
            </TableRow>
          ) : data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} align="center">
                No hay items
              </TableCell>
            </TableRow>
          ) : (
            data.map((item) => setValueTableCell(item))
          )}
        </TableBody>
      </Table>
      {Paginator && (
        <div className="flex justify-end p-4">
          {Paginator}
        </div>
      )}
    </>
  );
  // ...código existente...
};
export default TableComponent;
