import { productTypeColumn } from "./ProductTypeColumn"
import type { AxiosResponse } from "axios"
import type { ProductTypesData, FetchProductTypesParams } from "@/types/product-type.type"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"
import { useQueryStates, parseAsInteger, parseAsString, parseAsStringLiteral } from 'nuqs'
import { ProductTypeFilter } from "./ProductTypeFilter"
import { CustomDataTable } from "@/components/CustomDataTable"
import { ProductTypeCreate } from "./ProductTypeCreate"
import { TableSkeleton } from "@/components/skeletons/TableSkeleton"
import { TableLoading } from "@/components/skeletons/TableLoading"

const fetchProductTypes = async ({ page, search, perPage, sortBy, sortOrder }: FetchProductTypesParams) => {
    const response: AxiosResponse<ProductTypesData> = await api.get('/api/product-types', {
        params: { per_page: perPage, page, search, sort_by: sortBy, sort_order: sortOrder }
    })
    return response.data
}

export function ProductType() {

    const [params, setParams] = useQueryStates(
        {
            page: parseAsInteger.withDefault(1),
            perPage: parseAsInteger.withDefault(12),
            sortBy: parseAsStringLiteral(['id', 'name', 'username', 'email']).withDefault('id'),
            sortOrder: parseAsStringLiteral(['asc', 'desc']).withDefault('asc'),
            search: parseAsString.withDefault(''),
        },
        { history: 'push' }
    )

    const { data, isError, isLoading, isFetching, isPlaceholderData } = useQuery({
        queryKey: ['ProductTypesTable', params],
        queryFn: () => fetchProductTypes(params),
        placeholderData: (previousData) => previousData,
        refetchOnWindowFocus: false,
    })

    return (

        <div className="container mx-auto">

            <h2 className="font-bold text-2xl mb-5 px-2" >รายการ Product Types</h2>

            <div className="flex mb-10 md:mb-5 justify-between flex-wrap gap-y-8" >
                <ProductTypeCreate />

                <div className="w-full md:max-w-58" >
                    <ProductTypeFilter params={params} setParams={setParams} disabled={isLoading || isFetching} />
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
                            columns={productTypeColumn}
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