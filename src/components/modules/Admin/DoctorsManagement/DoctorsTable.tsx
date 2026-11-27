/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table";
import { getDoctors } from "@/services/doctor.services";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable, } from "@tanstack/react-table";

const DoctorsTable = () => {
    const doctorsColumns = useMemo<ColumnDef<any>[]>(
        () => [
            { accessorKey: "name", header: "Name" },
            { accessorKey: "specialization", header: "Specialization" },
            { accessorKey: "experience", header: "Experience" },
            { accessorKey: "rating", header: "Rating" },
        ],
        []
    );

    const { data: doctorDataResponse, isLoading, isError } = useQuery({
        queryKey: ["doctors"],
        queryFn: getDoctors,
    });

    const doctors = useMemo(
        () => doctorDataResponse?.data ?? [],
        [doctorDataResponse]
    );

    const table = useReactTable({
        data: doctors,
        columns: doctorsColumns,
        getCoreRowModel: getCoreRowModel(),
    });

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Failed to load doctors.</div>;

    return (
        <div>
            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <TableHead key={header.id}>
                                    {header.isPlaceholder
                                        ? null
                                        : flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id}>
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id}>
                                        {flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext()
                                        )}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell
                                colSpan={doctorsColumns.length}
                                className="text-center"
                            >
                                No doctors found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
};

export default DoctorsTable;