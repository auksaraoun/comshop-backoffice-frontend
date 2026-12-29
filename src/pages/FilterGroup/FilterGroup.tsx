import { CustomDataTable } from "@/components/CustomDataTable"
import { SearchFilter } from "@/components/SearchFilter"
import { TableLoading } from "@/components/skeletons/TableLoading"
import { TableSkeleton } from "@/components/skeletons/TableSkeleton"
import api from "@/lib/api"
import type { FetchFilterGroupParams, FilterGroupDatas } from "@/types/filter-group.type"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs"
import { FilterGroupColumn } from "./FilterGroupColumn"

const fetchFilters = async ({ page, search, perPage, sortBy, sortOrder }: FetchFilterGroupParams) => {
    const response = await api.get<FilterGroupDatas>('/api/filter-groups', {
        params: { per_page: perPage, page, search, sort_by: sortBy, sort_order: sortOrder }
    })
    return response.data
}

export function FilterGroup() {

    const [params, setParams] = useQueryStates(
        {
            page: parseAsInteger.withDefault(1),
            perPage: parseAsInteger.withDefault(12),
            sortBy: parseAsStringLiteral(['id', 'product_type_name']).withDefault('id'),
            sortOrder: parseAsStringLiteral(['asc', 'desc']).withDefault('asc'),
            search: parseAsString.withDefault('')
        },
        { history: 'push' }
    )

    const { data, isLoading, isFetching, isError, isPlaceholderData } = useQuery({
        queryKey: ['FilterGroups', params],
        queryFn: () => fetchFilters(params),
        placeholderData: keepPreviousData,
        refetchOnWindowFocus: false
    })

    return (
        <>
            <div className="container mx-auto">

                <h2 className="font-bold text-2xl mb-5 px-2" >รายการ Filter</h2>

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
                                columns={FilterGroupColumn}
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