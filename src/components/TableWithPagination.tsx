"use client";
import {
    useReactTable,
    getCoreRowModel,
    ColumnDef,
    flexRender,
    getFilteredRowModel,
    getPaginationRowModel
} from "@tanstack/react-table";
import "./TableWithPagination.css";
import { Secret } from "./schemas";

function TableWithPagination({
    data,
    columns,
    selectedRow,
    setSelectedRow
}: {
    data: Secret[];
    columns: ColumnDef<Secret>[];
    selectedRow: number | undefined;
    setSelectedRow: (v: number | undefined) => void;
}) {
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        debugTable: true
    });

    return (
        <div className="p-2">
            <div className="h-2" />
            <table className="styled-table">
                <thead>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                return (
                                    <th
                                        key={header.id}
                                        colSpan={header.colSpan}
                                    >
                                        {header.isPlaceholder ? null : (
                                            <div>
                                                {flexRender(
                                                    header.column.columnDef
                                                        .header,
                                                    header.getContext()
                                                )}
                                            </div>
                                        )}
                                    </th>
                                );
                            })}
                            <th
                                onClick={() => setSelectedRow(undefined)}
                                style={{ cursor: "pointer" }}
                            >
                                {selectedRow == undefined ? "Select" : " Clear"}
                            </th>
                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.map((row) => {
                        return (
                            <tr key={row.id}>
                                {row.getVisibleCells().map((cell) => {
                                    return (
                                        <td key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </td>
                                    );
                                })}
                                <td>
                                    <input
                                        id={`id-${row.original.id}`}
                                        className="form-check-input"
                                        type="radio"
                                        name={`name-${row.original.id}`}
                                        value={row.original.id}
                                        checked={
                                            row.original.id === selectedRow
                                        }
                                        onChange={() =>
                                            setSelectedRow(row.original.id)
                                        }
                                    />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            <div className="flex items-center gap-2">
                <button
                    className="border rounded p-1 btn"
                    onClick={() => table.setPageIndex(0)}
                    disabled={!table.getCanPreviousPage()}
                >
                    {"<<"}
                </button>
                <button
                    className="border rounded p-1 btn"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                >
                    {"<"}
                </button>
                <button
                    className="border rounded p-1 btn"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                >
                    {">"}
                </button>
                <button
                    className="border rounded p-1 btn"
                    onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                    disabled={!table.getCanNextPage()}
                >
                    {">>"}
                </button>
                <span className="flex items-center gap-1">
                    <div>Page</div>
                    <strong>
                        {table.getState().pagination.pageIndex + 1} of{" "}
                        {table.getPageCount()}
                    </strong>
                </span>
            </div>
        </div>
    );
}

export default TableWithPagination;
