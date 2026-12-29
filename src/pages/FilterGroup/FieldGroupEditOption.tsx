import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { FilterGroupUpdate } from "@/types/filter-group.type"
import { IconTrash } from "@tabler/icons-react"
import { useFormContext } from "react-hook-form"

type FilterGroupEditOptionParameter = {
    attrIndex: number,
    optionIndex: number,
    onRemove: () => void
}

export function FieldGroupEditOption({ attrIndex, optionIndex, onRemove }: FilterGroupEditOptionParameter) {

    const { register, formState: { errors } } = useFormContext<FilterGroupUpdate>()

    return (
        <>
            <div className="flex gap-x-3 items-center" >
                <Input
                    aria-invalid={!!errors.attrs?.[attrIndex]?.options?.[optionIndex]?.name}
                    placeholder="ตัวเลือก"
                    {...register(`attrs.${attrIndex}.options.${optionIndex}.name`)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') e.preventDefault()
                    }}
                />
                <Button
                    variant="ghost"
                    className="text-danger hover:bg-transparent! hover:text-danger/70 py-0! px-0!"
                    type="button"
                    onClick={onRemove}
                >
                    <IconTrash
                        className="size-5"
                    />
                </Button>

            </div>
            {errors.attrs?.[attrIndex]?.options?.[optionIndex]?.name && <FieldError errors={[errors.attrs?.[attrIndex]?.options?.[optionIndex]?.name]} />}
        </>
    )
}