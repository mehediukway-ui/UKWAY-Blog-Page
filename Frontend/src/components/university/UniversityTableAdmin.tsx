"use client";
import React, { useEffect, useState } from "react";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  SortingState,
  getPaginationRowModel,
} from "@tanstack/react-table";

import useUniversity from "./useUniversity";
import { InputNumber } from "antd";
import { EditCell } from "./EditCell";
import { useRouter } from "next/navigation";

interface University {
  id: string;
  universityName: string;
  countryName: string;
  location: string;
}

const columnHelper = createColumnHelper<University>();

const columns = [
  columnHelper.accessor((row, index) => index, {
    id: "index",
    cell: (info) => <i>{info.getValue() + 1}</i>,
    header: () => <span>Sl</span>,
  }),
  columnHelper.accessor("countryName", {
    cell: (info) => info.getValue(),
    header: () => <span>Country</span>,
  }),
  columnHelper.accessor("universityName", {
    cell: (info) => info.getValue(),
    header: () => <span>University</span>,
  }),
  columnHelper.accessor((row) => row.location, {
    id: "location",
    cell: (info) => <i>{info.getValue()}</i>,
    header: () => <span>Location</span>,
  }),
  columnHelper.display({
    id: "edit",
    cell: EditCell,
    header: () => <span>Action</span>,
  }),
];

const UniversityTableAdmin: React.FC = () => {
  const router = useRouter();
  const onClick = (id: string) => {
    router.push(`/universityDetails/${id}`);
  };
  const {
    data: originalData,
    isValidating,
    addRow,
    updateRow,
    deleteRow,
  } = useUniversity();

  const [sorting, setSorting] = useState<SortingState>([]);

  const [data, setData] = useState<University[]>([]);

  const [editedRows, setEditedRows] = useState({});
  const [validRows, setValidRows] = useState({});

  useEffect(() => {
    if (isValidating) return;
    setData([...originalData]);
  }, [isValidating]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
    meta: {
      editedRows,
      setEditedRows,
      validRows,
      setValidRows,
      removeRow: (rowIndex: number) => {
        deleteRow(data[rowIndex].id);
      },
    },
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <>
      <div className="flex flex-col h-screen overflow-y-scroll w-full mx-auto py-4">
        <table className="border mx-4">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="border-b text-gray-800 uppercase"
              >
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 pr-2 py-4 font-medium text-left border"
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        {...{
                          className: header.column.getCanSort()
                            ? "cursor-pointer select-none flex min-w-[36px]"
                            : "",
                          onClick: header.column.getToggleSortingHandler(),
                        }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: <span className="pl-2">↑</span>,
                          desc: <span className="pl-2">↓</span>,
                        }[header.column.getIsSorted() as string] ?? null}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, rowIndex) => (
              <tr
                key={row.id}
                className="border-b cursor-pointer"
                onClick={() => onClick(data[rowIndex].id)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 pt-[14px] pb-[18px] border">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex sm:flex-row flex-col mx-4 mt-4 items-center gap-2 text-xs">
          <div className="sm:mr-auto sm:mb-0 mb-2">
            <span className="mr-2">Items per page</span>
            <select
              className="border p-1 rounded w-16 border-gray-200"
              value={table.getState().pagination.pageSize}
              onChange={(e) => {
                table.setPageSize(Number(e.target.value));
              }}
            >
              {[10, 20, 30, 40].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  {pageSize}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button
              className={`${
                !table.getCanPreviousPage()
                  ? "bg-gray-100"
                  : "hover:bg-gray-200 hover:curstor-pointer bg-gray-100"
              } rounded p-1`}
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="w-5 h-5">{"<<"}</span>
            </button>
            <button
              className={`${
                !table.getCanPreviousPage()
                  ? "bg-gray-100"
                  : "hover:bg-gray-200 hover:curstor-pointer bg-gray-100"
              } rounded p-1`}
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="w-5 h-5">{"<"}</span>
            </button>
            <span className="flex items-center gap-1 text-[18px]">
              <InputNumber
                min={1}
                max={table.getPageCount()}
                value={table.getState().pagination.pageIndex + 1}
                onChange={(value) => {
                  const page = value ? Number(value) - 1 : 0;
                  table.setPageIndex(page);
                }}
                className=" p-1 w-10"
                controls={false}
              />
              of {table.getPageCount()}
            </span>
            <button
              className={`${
                !table.getCanNextPage()
                  ? "bg-gray-100"
                  : "hover:bg-gray-200 hover:curstor-pointer bg-gray-100"
              } rounded p-1`}
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <span className="w-5 h-5">{">"}</span>
            </button>
            <button
              className={`${
                !table.getCanNextPage()
                  ? "bg-gray-100"
                  : "hover:bg-gray-200 hover:curstor-pointer bg-gray-100"
              } rounded p-1`}
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <span className="w-5 h-5">{">>"}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default UniversityTableAdmin;
