import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { usePathParamsNumber } from "@/hooks/use-path-params-number"
import api from "@/lib/api";
import type { BluePrintData } from "@/types/blueprint";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { Form } from "react-hook-form";
import { Navigate } from "react-router-dom";

const fetchBlueprint = async (id: number) => {
    const response = await api.get<BluePrintData>(`/api/blueprints/${id}`)
    return response.data
}

export function BlueprintEdit() {

    const params = usePathParamsNumber(['id'])

    if (params === null) return <Navigate to="/404" />

    const id = params.id

    return <BlueprintForm id={id} />
}

function BlueprintForm({ id }: { id: number }) {
    const { data, isLoading, isError } = useQuery({
        queryKey: ['BlueprintEdit', id],
        queryFn: () => fetchBlueprint(id)
    })

    console.log(data);

    return (
        <>
            {!isLoading && !isError && data && (
                <div className="max-w-[500px]" >
                    <div className="flex flex-col mb-2" >
                        <h2 className="font-bold text-2xl" >แก้ไข Blueprint</h2>
                    </div>
                    <div className="mb-3" >
                        ชนิดสินค้า : {data.data.product_type_name}
                    </div>
                    <FieldGroup className="rounded-lg border p-4" >
                        <FieldSet>
                            <div className="flex justify-between" >
                                <h3 className="font-bold text-xl" >หัวข้อหลัก</h3>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="bg-danger cursor-pointer hover:bg-danger/90 px-1"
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
                            <Input />
                        </FieldSet>
                        <hr />
                        <div className="flex justify-between" >
                            <div className="text-xl" >หัวข้อย่อย</div>
                            <div className="flex" >
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="bg-primary cursor-pointer hover:bg-primary/90 px-1"
                                >
                                    <IconPlus />
                                    <span>เพิ่มหัวข้อย่อย</span>
                                </Button>
                            </div>
                        </div>
                        <FieldSet className="rounded-lg border p-4" >
                            <Field className="" >
                                <FieldLabel>ชื่อหัวข้อย่อย <span className="text-destructive" >*</span></FieldLabel>
                                <Input
                                    placeholder="ใส่ชื่อหัวข้อย่อย"
                                />
                            </Field>
                            <Field className="" >
                                <FieldLabel>ประเภทหัวข้อย่อย <span className="text-destructive" >*</span></FieldLabel>
                                <Select>
                                    <SelectTrigger
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="เลือกประเภท" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="text" >
                                            Text
                                        </SelectItem>
                                        <SelectItem value="select" >
                                            Select
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </Field>
                            <hr />
                            <FieldSet>
                                <div className="flex justify-between" >
                                    <FieldLabel>Options <span className="text-destructive" >*</span></FieldLabel>
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        className="bg-primary cursor-pointer hover:bg-primary/90 px-1"
                                    >
                                        <IconPlus />
                                        <span>เพิ่ม Option</span>
                                    </Button>
                                </div>
                                <Field className="rounded border p-4" >
                                    <FieldLabel>ชื่อ option <span className="text-destructive" >*</span></FieldLabel>
                                    <Input />
                                </Field>
                            </FieldSet>
                        </FieldSet>
                    </FieldGroup>
                </div>
            )}
        </>
    )

}