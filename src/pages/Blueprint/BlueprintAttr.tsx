import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { BlueprintUpdate } from "@/types/blueprint"
import { IconTrash } from "@tabler/icons-react"
import { Controller, useFormContext, useWatch, type ControllerRenderProps } from "react-hook-form"
import { BlueprintEditOption } from "./BlueprintEditOption"

type BlueprintAttrParameter = {
    titleIndex: number,
    attrIndex: number,
    onRemove: () => void
}

export function BlueprintEditAttr({ titleIndex, attrIndex, onRemove }: BlueprintAttrParameter) {

    const { control, setValue, register, formState } = useFormContext<BlueprintUpdate>()

    const errors = formState.errors

    const type = useWatch({
        control,
        name: `titles.${titleIndex}.attrs.${attrIndex}.type`
    })

    const handleChangeSelect = (value: string, field: ControllerRenderProps<BlueprintUpdate>, index: number) => {
        field.onChange(value)
        setValue(`titles.${titleIndex}.attrs.${index}.options`, [])
    }

    return (
        <FieldSet className="rounded-lg border p-4" >
            <Field className="" >
                <div className="flex justify-between" >
                    <FieldLabel>ชื่อหัวข้อย่อย <span className="text-destructive" >*</span></FieldLabel>
                    <Button
                        variant="secondary"
                        size="sm"
                        className="bg-danger cursor-pointer hover:bg-danger/90 px-1"
                        type="button"
                        onClick={onRemove}
                    >
                        <IconTrash />
                    </Button>
                </div>
                <Input
                    placeholder="ใส่ชื่อหัวข้อย่อย"
                    {...register(`titles.${titleIndex}.attrs.${attrIndex}.name`)}
                />
                {errors.titles?.[titleIndex]?.attrs?.[attrIndex]?.name && <FieldError errors={[errors.titles?.[titleIndex].attrs?.[attrIndex].name]} />}
            </Field>
            <Field className="" >
                <FieldLabel>ประเภทหัวข้อย่อย <span className="text-destructive" >*</span></FieldLabel>
                <Controller
                    control={control}
                    name={`titles.${titleIndex}.attrs.${attrIndex}.type`}
                    render={({ field }) => {
                        return (
                            <Select value={field.value} onValueChange={(value) => handleChangeSelect(value, field, attrIndex)} >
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
                        )
                    }}
                />
                {errors.titles?.[titleIndex]?.attrs?.[attrIndex]?.type && <FieldError errors={[errors.titles?.[titleIndex].attrs?.[attrIndex].type]} />}
            </Field>
            {type === 'select' && (
                <>
                    <hr />
                    <BlueprintEditOption titleIndex={titleIndex} attrIndex={attrIndex} />
                </>
            )}
        </FieldSet>
    )
}