import { Button } from "@/components/ui/button";
import type { BlueprintUpdate } from "@/types/blueprint.type";
import { IconPlus } from "@tabler/icons-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { BlueprintEditAttr } from "./BlueprintAttr";

export function BlueprintEditAttrs({ titleIndex }: { titleIndex: number }) {

    const { control } = useFormContext<BlueprintUpdate>()
    const { fields, append, remove } = useFieldArray({ control, name: `titles.${titleIndex}.attrs`, keyName: "key" })

    const handleAddAttr = () => {

        append({
            name: '',
            type: 'text',
            options: []
        })
    }

    return (
        <>
            <div className="flex justify-between" >
                <div className="text-xl" >หัวข้อย่อย</div>
                <div className="flex" >
                    <Button
                        variant="secondary"
                        size="sm"
                        className="bg-primary cursor-pointer hover:bg-primary/90 px-1"
                        type="button"
                        onClick={handleAddAttr}
                    >
                        <IconPlus />
                        <span>เพิ่มหัวข้อย่อย</span>
                    </Button>
                </div>
            </div>

            {fields.map((attr, index) => {
                return (
                    <BlueprintEditAttr key={`attr.${attr.key}`} titleIndex={titleIndex} attrIndex={index} onRemove={() => remove(index)} />
                )
            })}
        </>
    )
}