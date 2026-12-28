import { CustomDataTable } from "@/components/CustomDataTable"
import { SearchFilter } from "@/components/SearchFilter"
import { TableLoading } from "@/components/skeletons/TableLoading"
import { TableSkeleton } from "@/components/skeletons/TableSkeleton"
import api from "@/lib/api"
import type { BrandsData, FetchBrandParams } from "@/types/brand.type"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs"
import { BrandColumn } from "./BrandColumn"
import { BrandCreate } from "./BrandCreate"

const fetchBrands = async ({ page, search, perPage, sortBy, sortOrder }: FetchBrandParams) => {
    const response = await api.get<BrandsData>('/api/brands', {
        params: { per_page: perPage, page, search, sort_by: sortBy, sort_order: sortOrder }
    })
    return response.data
}
export function Brand() {

    const [params, setParams] = useQueryStates(
        {
            page: parseAsInteger.withDefault(1),
            perPage: parseAsInteger.withDefault(12),
            sortBy: parseAsStringLiteral(['id', 'name']).withDefault('id'),
            sortOrder: parseAsStringLiteral(['asc', 'desc']).withDefault('asc'),
            search: parseAsString.withDefault('')
        },
        { history: 'push' }
    )

    const { data, isLoading, isError, isFetching, isPlaceholderData } = useQuery({
        queryKey: ['Brands', params],
        queryFn: () => fetchBrands(params),
        placeholderData: keepPreviousData,
        refetchOnWindowFocus: false
    })

    return (
        <div className="container mx-auto">

            <h2 className="font-bold text-2xl mb-5 px-2" >รายการ Brand</h2>

            <div className="flex mb-10 md:mb-5 justify-between flex-wrap gap-y-8" >
                <div>
                    <BrandCreate />
                </div>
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
                            columns={BrandColumn}
                            data={data}
                            params={params}
                            setParams={setParams}
                        />
                    </div>
                </div>
            )}

        </div>
    )
}