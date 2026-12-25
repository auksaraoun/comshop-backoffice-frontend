import { TableLoading } from "@/components/skeletons/TableLoading"
import { TableSkeleton } from "@/components/skeletons/TableSkeleton"
import api from "@/lib/api"
import type { BluePrintsData, FetchBlueprintsParams } from "@/types/blueprint"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs"
import { SearchFilter } from "@/components/SearchFilter"
import { CustomDataTable } from "@/components/CustomDataTable"
import { BlueprintColumn } from "./BlurprintColumn"

const fetchBlueprints = async ({ page, perPage, sortBy, sortOrder, search }: FetchBlueprintsParams) => {
    const response = await api.get<BluePrintsData>('/api/blueprints', {
        params: {
            page,
            per_page: perPage,
            sort_by: sortBy,
            sort_order: sortOrder,
            search
        },
    })
    return response.data
}

export function Blueprint() {
    const [params, setParams] = useQueryStates(
        {
            page: parseAsInteger.withDefault(1),
            perPage: parseAsInteger.withDefault(12),
            sortBy: parseAsStringLiteral(['product_type_name', 'id']).withDefault('id'),
            sortOrder: parseAsStringLiteral(['asc', 'desc']).withDefault('asc'),
            search: parseAsString.withDefault('')
        },
        { 'history': 'push' }
    )


    const { data, isError, isLoading, isFetching, isPlaceholderData } = useQuery({
        queryKey: ['BlueprintTable', params],
        queryFn: () => fetchBlueprints(params),
        placeholderData: keepPreviousData,
        refetchOnWindowFocus: false,
    })


    return (
        <>
            <div className="container mx-auto">

                <h2 className="font-bold text-2xl mb-5 px-2" >รายการ Admin</h2>

                <div className="flex mb-10 md:mb-5 justify-end flex-wrap gap-y-8" >

                    <div className="w-full md:max-w-58" >
                        <SearchFilter />
                    </div>
                </div>

                {!isError && isLoading && <TableSkeleton />}

                {isError && (
                    <p className="text-destructive text-center py-10">* เกิดข้อผิดพลาด ไม่สามารถโหลดข้อมูลได้</p>
                )}

                {!isError && data && (
                    <div className="relative">
                        {isFetching && (
                            <TableLoading />
                        )}
                        <div className={isPlaceholderData ? "opacity-70 transition-opacity select-none z-0" : "transition-opacity"}>
                            <CustomDataTable
                                columns={BlueprintColumn}
                                data={data}
                                params={params}
                                setParams={setParams}
                            />
                        </div>
                    </div>
                )}

            </div>
        </>
    )
}