import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { FilterGroupUpdate } from "@/types/filter-group.type"
import { IconPlus, IconTrash } from "@tabler/icons-react"
import { useFieldArray, useFormContext } from "react-hook-form"
import { Label } from "@/components/ui/label"
import { FieldGroupEditOption } from "./FieldGroupEditOption"
import { useRef, useState } from "react"

type FilterGroupEditAttrParameter = {
    attrIndex: number,
    onRemove: (attrIndex: number) => void
}

export function FilterGroupEditAttr({ attrIndex, onRemove }: FilterGroupEditAttrParameter) {

    const inputNewOption = useRef<HTMLInputElement>(null)

    const [isNewOptionValid, setisNewOptionValid] = useState<boolean>(true)

    const { register, control, formState: { errors } } = useFormContext<FilterGroupUpdate>()

    const { fields, append, remove } = useFieldArray({ control, name: `attrs.${attrIndex}.options`, keyName: "key" })

    const removeFieldGroupOption = (index: number) => {
        remove(index)
    }

    const validateInputNewOption = () => {
        const value = inputNewOption.current?.value.trim() || ''
        const isValid = value.length > 0 && value.length <= 255;
        setisNewOptionValid(isValid)
        return isValid
    }

    const addOption = () => {
        const isValid = validateInputNewOption()
        if (isValid && inputNewOption.current) {
            append({ name: inputNewOption.current.value.trim() }, { shouldFocus: false })
            inputNewOption.current.value = ""
            inputNewOption.current.setCustomValidity("")
            inputNewOption.current.focus()
        }
    }

    return (
        <div className="border rounded-lg" >
            <div className="border-b flex justify-end" >
                <Button
                    variant="outline"
                    className="rounded-none rounded-tr-lg text-danger border-danger! hover:bg-danger!"
                    type="button"
                    onClick={() => onRemove(attrIndex)}
                >
                    <IconTrash />
                </Button>
            </div>
            <FieldSet className="grid grid-cols-12 gap-4 p-4" >
                <Field
                    data-invalid={!!errors.attrs?.[attrIndex]?.name}
                    className="col-span-6"
                >
                    <Label>ชื่อ <span className="text-destructive" >*</span></Label>
                    <Input
                        aria-invalid={!!errors.attrs?.[attrIndex]?.name}
                        {...register(`attrs.${attrIndex}.name`)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') e.preventDefault()
                        }}
                    />
                    {errors.attrs?.[attrIndex]?.name && <FieldError errors={[errors.attrs?.[attrIndex]?.name]} />}
                </Field>
                <div className="col-span-6 gap-3 flex flex-col" >
                    <Field data-invalid={!isNewOptionValid}  >
                        <Label>ตัวเลือก <span className="text-destructive" ></span></Label>
                        <div className="flex gap-x-4 items-center" >
                            <Input
                                aria-invalid={!isNewOptionValid}
                                placeholder="ใส่ตัวเลือก แล้วกด Enter เพื่อเพิ่มได้ทันที"
                                onKeyDown={(e) => {
                                    if (e.key == 'Enter' && !e.nativeEvent.isComposing) {
                                        e.preventDefault()
                                        addOption()
                                    }
                                }}
                                onChange={(e) => {
                                    // กันการบันทึกเมื่อยังมีตัวเลือกที่พิมพ์ค้างไว้แต่ยังไม่ได้เพิ่ม
                                    const hasPendingOption = e.currentTarget.value.trim().length > 0
                                    e.currentTarget.setCustomValidity(hasPendingOption ? 'กด Enter หรือ + เพื่อเพิ่มตัวเลือกก่อนบันทึก' : '')
                                    if (e.currentTarget.value.length > 0) validateInputNewOption()
                                    if (e.currentTarget.value.length == 0) setisNewOptionValid(true)
                                }}
                                ref={inputNewOption}
                            />
                            <Button
                                variant="ghost"
                                className="text-primary hover:bg-transparent! hover:text-primary/70 py-0! px-0!"
                                type="button"
                                onClick={addOption}
                            >
                                <IconPlus
                                    className="size-5"
                                />
                            </Button>
                        </div>

                        {!isNewOptionValid && <FieldError errors={[{ message: 'จำเป็นต้องมีอย่างน้อย 1 ตัวอักษร และไม่เกิน 255 ตัวอักษร' }]} />}
                    </Field>

                    <hr />

                    {fields.map((field, index) => {
                        return (
                            <FieldGroupEditOption key={field.key} optionIndex={index} attrIndex={attrIndex} onRemove={() => removeFieldGroupOption(index)} />
                        )
                    })}
                </div>
            </FieldSet>
        </div>
    )
}