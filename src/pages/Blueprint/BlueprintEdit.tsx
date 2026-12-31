import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { usePathParamsNumber } from "@/hooks/use-path-params-number"
import api from "@/lib/api";
import { BlueprintSchemaUpdate, type BluePrintData, type BlueprintUpdate } from "@/types/blueprint.type";
import { IconDeviceFloppy, IconPlus, IconTrash } from "@tabler/icons-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { Navigate, useNavigate } from "react-router-dom";
import { BlueprintEditAttrs } from "./BlueprintEditAttrs";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "@/components/ui/spinner";
import { isAxiosError } from "axios";
import { useState } from "react";
import type { ResponseError } from "@/types/util.type";
import { AlertError } from "@/components/AlertError";
import { handleApiError } from "@/utils/utils";
import { toast } from "sonner";

const fetchBlueprint = async (id: number) => {
    const response = await api.get<BluePrintData>(`/api/blueprints/${id}`)
    return response.data
}

export function BlueprintEdit() {

    const params = usePathParamsNumber(['id'])

    if (params === null) return <Navigate to="/404" replace />

    const id = params.id

    return <BlueprintForm id={id} />
}

function BlueprintForm({ id }: { id: number }) {
    const [serverErrors, setServerErrors] = useState<ResponseError | undefined>()
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    const { data, isLoading, isError } = useQuery({
        queryKey: ['Blueprints', id],
        queryFn: () => fetchBlueprint(id),
        // ไม่โหลดซ้ำหรือใช้ cache เก่า เพราะข้อมูลใหม่จะ reset ฟอร์มที่กำลังแก้อยู่
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        gcTime: 0
    })

    const mutation = useMutation({
        mutationFn: (data: BlueprintUpdate) => api.put(`/api/blueprints/${id}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["Blueprints", id] })
            toast.success(`แก้ไข Blueprint ${data?.data.product_type_name} สำเร็จ!`, { position: "top-center" })
            navigate('/blueprints')
        },
        onError: (errors) => {
            if (isAxiosError(errors) && errors.response?.status === 422) {
                setServerErrors(errors.response.data)
            } else {
                handleApiError(errors)
            }
        }
    })

    const form = useForm<BlueprintUpdate>({
        defaultValues: { titles: [] },
        resolver: zodResolver(BlueprintSchemaUpdate),
        values: data ? { titles: data.data.titles } : undefined
    })

    const { errors } = form.formState

    const { fields, append, remove } = useFieldArray({ control: form.control, name: "titles", keyName: "key" })

    const handleAddTitle = () => {
        append({
            name: "",
            attrs: []
        })
        return
    }

    const handleRemoveTitle = (index: number) => {
        remove(index)
    }

    const onSubmit = (data: BlueprintUpdate) => {
        setServerErrors(undefined)
        mutation.mutate(data)
    }
    return (
        <FormProvider {...form} >
            <form onSubmit={form.handleSubmit(onSubmit)}
            >
                {!isLoading && !isError && data && (
                    <div className="" >
                        <div className="flex flex-col mb-2" >
                            <h2 className="font-bold text-2xl" >แก้ไข Blueprint</h2>
                        </div>
                        <div className="mb-3" >
                            ชนิดสินค้า : {data.data.product_type_name}
                        </div>

                        <Field>
                            {serverErrors?.errors && <AlertError errors={serverErrors.errors} />}
                        </Field>

                        <div className="flex justify-between" >
                            <Button
                                variant="secondary"
                                size="sm"
                                className="bg-primary cursor-pointer hover:bg-primary/90 px-1 mb-4"
                                onClick={() => handleAddTitle()}
                                type="button"
                            >
                                <IconPlus />
                                เพิ่มหัวข้อ
                            </Button>
                            <Button
                                variant="secondary"
                                size="sm"
                                className="bg-primary cursor-pointer hover:bg-primary/90 px-1 mb-4"
                                type="submit"
                                disabled={mutation.isPending}
                            >
                                {mutation.isPending
                                    ?
                                    (<><Spinner />Loading</>)
                                    :
                                    (<><IconDeviceFloppy />บันทึก</>)
                                }

                            </Button>
                        </div>

                        <div className="grid grid-cols-12 gap-6" >
                            {
                                fields.map((field, index) => {
                                    return (
                                        <div key={`title.${field.key}`} className="col-span-12 lg:col-span-6 xl:col-span-4">
                                            <FieldGroup className="rounded-lg border p-4" >
                                                <FieldSet>
                                                    <div className="flex justify-between" >
                                                        <h3 className="font-bold text-xl" >หัวข้อหลัก</h3>
                                                        <Button
                                                            variant="destructive"
                                                            size="sm"
                                                            className="cursor-pointer px-1"
                                                            onClick={() => handleRemoveTitle(index)}
                                                            type="button"
                                                        >
                                                            <IconTrash />
                                                        </Button>
                                                    </div>
                                                    <FieldLabel className="" >
                                                        ชื่อหัวข้อหลัก
                                                        <span className="text-destructive" >
                                                            *
                                                        </span>
                                                    </FieldLabel>
                                                    <Input
                                                        {...form.register(`titles.${index}.name`)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') e.preventDefault()
                                                        }}
                                                    />
                                                    {errors.titles?.[index]?.name && <FieldError errors={[errors.titles[index].name]} />}
                                                </FieldSet>
                                                <hr />
                                                <BlueprintEditAttrs titleIndex={index} />
                                            </FieldGroup>
                                        </div>
                                    )
                                })
                            }
                        </div>

                    </div>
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