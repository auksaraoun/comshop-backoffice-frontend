import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { BlueprintUpdate } from "@/types/blueprint.type";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { useFieldArray, useFormContext } from "react-hook-form";

export function BlueprintEditOption({ titleIndex, attrIndex }: { titleIndex: number, attrIndex: number }) {
    const { control, register, formState } = useFormContext<BlueprintUpdate>()

    const errors = formState.errors

    const { fields, append, remove } = useFieldArray({ control, name: `titles.${titleIndex}.attrs.${attrIndex}.options`, keyName: 'key' })

    return (
        <FieldSet>
            <div className="flex justify-between" >
                <FieldLabel>Options</FieldLabel>
                <Button
                    variant="secondary"
                    size="sm"
                    className="bg-primary cursor-pointer hover:bg-primary/90 px-1"
                    type="button"
                    onClick={() => append({ name: '' })}
                >
                    <IconPlus />
                    <span>เพิ่ม Option</span>
                </Button>
            </div>
            {fields.map((field, index) => {
                return (
                    <Field key={`option.${field.key}`} className="rounded border p-4" >
                        <div className="flex justify-between" >
                            <FieldLabel>ชื่อ option <span className="text-destructive" >*</span></FieldLabel>
                            <Button
                                variant="secondary"
                                size="sm"
                                className="bg-danger cursor-pointer hover:bg-danger/90 px-1"
                                type="button"
                                onClick={() => remove(index)}
                            >
                                <IconTrash />
                            </Button>
                        </div>
                        <Input
                            {...register(`titles.${titleIndex}.attrs.${attrIndex}.options.${index}.name`)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') e.preventDefault()
                            }}
                        />
                        {errors.titles?.[titleIndex]?.attrs?.[attrIndex]?.options?.[index]?.name &&
                            <FieldError errors={[errors.titles?.[titleIndex]?.attrs?.[attrIndex]?.options?.[index]?.name]} />
                        }
                    </Field>
                )
            })}
        </FieldSet>
    )
}