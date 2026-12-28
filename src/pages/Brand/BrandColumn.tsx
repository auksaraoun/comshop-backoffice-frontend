import { SortableHeader } from "@/components/SortableHeader"
import type { Brand } from "@/types/brand.type"
import type { ColumnDef } from "@tanstack/react-table"
import { BrandEdit } from "./BrandEdit"
import { BrandDelete } from "./BrandDelete"

export const BrandColumn: ColumnDef<Brand>[] = [
    {
        accessorKey: "index",
        header: "#",
        cell: ({ row, table }) => {
            const { pageIndex, pageSize } = table.getState().pagination
            return pageIndex * pageSize + row.index + 1
        },
    },
    {
        accessorKey: "name",
        header: ({ column }) => {
            return (
                <SortableHeader column={column} label="Name" />
            )
        },
    },
    {
        accessorKey: "action",
        header: "",
        cell: ({ row }) => {
            return (
                <div key={row.original.id} className="flex justify-center gap-4" >
                    <BrandEdit brand={row.original} />
                    <BrandDelete brand={row.original} />
                </div>
            )
        },
    },
]