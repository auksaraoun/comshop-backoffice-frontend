import { AlertError } from "@/components/AlertError"
import { Button } from "@/components/ui/button"
import { Field, } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { usePathParamsNumber } from "@/hooks/use-path-params-number"
import api from "@/lib/api"
import { filterGroupSchemaUpdate, type FilterGroupData, type FilterGroupUpdate } from "@/types/filter-group.type"
import type { ResponseError } from "@/types/util.type"
import { zodResolver } from "@hookform/resolvers/zod"
import { IconDeviceFloppy, IconPlus } from "@tabler/icons-react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { FormProvider, useFieldArray, useForm } from "react-hook-form"
import { Navigate, useNavigate } from "react-router-dom"
import { FilterGroupEditAttr } from "./FilterGroupEditAttr"
import { toast } from "sonner"
import { isAxiosError } from "axios"
import { handleApiError } from "@/utils/utils"

export function FilterGroupEdit() {

    const params = usePathParamsNumber(['id'])

    if (params === null) return <Navigate to="/404" replace />

    const id = params.id

    return <FilterAttr id={id} />
}

const fetchBlueprint = async (id: number) => {
    const response = await api.get<FilterGroupData>(`/api/filter-groups/${id}`)
    return response.data.data
}

export function FilterAttr({ id }: { id: number }) {
    const [serverErrors, setServerErrors] = useState<ResponseError | undefined>()
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    const { data, isLoading, isError } = useQuery({
        queryKey: ['FilterGroups', id],
        queryFn: () => fetchBlueprint(id),
        // ไม่โหลดซ้ำหรือใช้ cache เก่า เพราะข้อมูลใหม่จะ reset ฟอร์มที่กำลังแก้อยู่
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        gcTime: 0
    })

    const { mutate, isPending } = useMutation({
        mutationFn: (data: FilterGroupUpdate) => api.put(`/api/filter-groups/${id}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["FilterGroups", id] })
            toast.success(`แก้ไข Filter ${data?.product_type_name} สำเร็จ!`, { position: "top-center" })
            navigate('/filter-groups')
        },
        onError: (errors) => {
            if (isAxiosError(errors) && errors.response?.status === 422) {
                setServerErrors(errors.response.data)
            } else {
                handleApiError(errors)
            }
        }
    })


    const form = useForm<FilterGroupUpdate>({
        resolver: zodResolver(filterGroupSchemaUpdate),
        defaultValues: { attrs: [] },
        values: data ? { attrs: data.attrs } : undefined
    })

    const { fields, append, remove } = useFieldArray({ control: form.control, name: 'attrs', keyName: 'key' })

    const addFieldGroup = () => {
        append({
            name: "",
            options: []
        })
    }

    const removeFieldGroupAttr = (index: number) => {
        remove(index)
    }

    const onSubmit = (data: FilterGroupUpdate) => {
        setServerErrors(undefined)
        mutate(data)
    }

    return (
        <FormProvider {...form} >
            <form onSubmit={form.handleSubmit(onSubmit)} >

                {!isLoading && !isError && data && (
                    <>
                        <div className="mb-4" >
                            <div className="flex flex-col mb-2" >
                                <h2 className="font-bold text-2xl" >แก้ไข Filter</h2>
                            </div>
                            <div className="mb-3 flex justify-between" >
                                <div>
                                    ชนิดสินค้า : {data.product_type_name}
                                </div>
                                <Button
                                    disabled={isPending}
                                    variant="secondary"
                                    size="sm"
                                    className="bg-primary cursor-pointer hover:bg-primary/90 px-1 mb-4"
                                    type="submit"
                                >
                                    {!isPending
                                        ? (
                                            <>
                                                <IconDeviceFloppy />บันทึก
                                            </>
                                        )
                                        : (
                                            <>
                                                <Spinner /> Loading
                                            </>
                                        )
                                    }
                                </Button>
                            </div>
                        </div>

                        <Field>
                            {serverErrors?.errors && <AlertError errors={serverErrors.errors} />}
                        </Field>

                        <div className="flex gap-y-4 flex-col" >
                            {fields.length == 0 && (
                                <div className="text-center" >
                                    * ไม่มีข้อมูล
                                </div>
                            )}

                            {fields.map((field, index) => {
                                return (
                                    <FilterGroupEditAttr key={field.key} attrIndex={index} onRemove={removeFieldGroupAttr} />
                                )
                            })}

                        </div>

                        <Button
                            variant="secondary"
                            size="sm"
                            className="bg-primary cursor-pointer hover:bg-primary/90 px-1 mb-4 mt-6"
                            type="button"
                            onClick={addFieldGroup}
                        >
                            <IconPlus />
                            เพิ่มหัวข้อ
                        </Button>
                    </>
                )}

                {isLoading && (
                    <div className="w-full flex items-center justify-center gap-2" >
                        <Spinner /> กำลังโหลด...
                    </div>
                )}

                {isError && (
                    <h3 className="text-destructive text-3xl" >Server Error !</h3>
                )}

            </form>
        </FormProvider>
    )
}