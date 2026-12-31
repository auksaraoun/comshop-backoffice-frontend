import { z } from "zod";
import type { Meta } from "./util.type"

export interface BlueprintOption {
    id: number,
    name: string,
}

export type BlueprintAttr = z.infer<typeof attrSchema>

export interface BlueprintTitle {
    id: number,
    name: string,
    attrs: BlueprintAttr[]
}

export interface Blueprint {
    id: number,
    product_type_name: string
    product_type_id: number
    titles: BlueprintTitle[]
}

export interface BluePrintsData {
    data: Blueprint[],
    message: string,
    success: boolean
    meta: Meta
}

export interface BluePrintData {
    data: Blueprint,
    message: string,
    success: boolean
}


const id = z.number().int().optional()
const name = z.string().trim().min(1, 'กรุณากรอกชื่อ').max(255, 'ชื่อต้องไม่เกิน 255 ตัวอักษร')

const optionSchema = z.object({ id, name })

type OptionInput = z.infer<typeof optionSchema>

const attrSchema = z.discriminatedUnion('type', [
    z.object({
        id,
        name,
        type: z.literal('text'),
        // text ไม่มี option: ล้างตอน submit เพื่อให้สลับกลับเป็น select ได้โดยค่าไม่หาย
        options: z.custom<OptionInput[]>().transform((): OptionInput[] => [])
    }),
    z.object({ id, name, type: z.literal('select'), options: z.array(optionSchema) })
], { error: 'กรุณาเลือกประเภท' })

const titleSchema = z.object({ id, name, attrs: z.array(attrSchema) })

const isDistinct = (item: { id?: number }[]) => {
    const ids = item.map((i) => i.id).filter((i) => i !== undefined);
    return new Set(ids).size === ids.length;
}

export const BlueprintSchemaUpdate = z
    .object({ titles: z.array(titleSchema) })
    .superRefine(({ titles }, ctx) => {
        const attrs = titles.flatMap((t) => t.attrs)
        const options = attrs.flatMap((a) => a.options)

        if (!isDistinct(titles)) ctx.addIssue({ code: 'custom', path: ['titles'], message: 'id ของ title ซ้ำ' })
        if (!isDistinct(attrs)) ctx.addIssue({ code: 'custom', 'path': ['titles'], message: 'id ของ attr ซ้ำ' })
        if (!isDistinct(options)) ctx.addIssue({ code: 'custom', path: ['titles'], message: 'id ของ option ซ้ำ' })
    })

export type BlueprintUpdate = z.infer<typeof BlueprintSchemaUpdate>

export interface FetchBlueprintsParams {

    page: number,
    perPage: number,
    sortBy: 'product_type_name' | 'id',
    sortOrder: 'asc' | 'desc',
    search: string
}