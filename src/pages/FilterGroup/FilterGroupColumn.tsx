import { SortableHeader } from "@/components/SortableHeader"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { IconEdit } from "@tabler/icons-react"
import type { FilterGroup } from "@/types/filter-group.type"
export const FilterGroupColumn: ColumnDef<FilterGroup>[] = [
    {
        accessorKey: "index",
        header: "#",
        cell: ({ row, table }) => {
            const { pageIndex, pageSize } = table.getState().pagination
            return pageIndex * pageSize + row.index + 1
        }
    },
    {
        accessorKey: "product_type_name",
        header: ({ column }) => {
            return <SortableHeader column={column} label="ประเภทสินค้า" />
        },
    },
    {
        accessorKey: "action",
        header: "",
        cell: ({ row }) => {
            return (
                <Button
                    asChild key={row.original.id}
                    variant="secondary"
                    size="sm"
                    className="bg-warning cursor-pointer hover:bg-warning/90 px-1 min-w-[70.1px]"
                >
                    <Link to={`/filter-groups/${row.original.id}/edit`} >
                        <IconEdit />
                        แก้ไข
                    </Link>
                </Button>
            )
        }
    }

]