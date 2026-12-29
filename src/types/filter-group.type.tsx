import { z } from "zod";
import type { Meta } from "./util.type";

const id = z.number().int().optional()
const name = z.string().trim().min(1, 'กรุณากรอกชื่อ').max(255, 'ชื่อต้องไม่เกิน 255 ตัวอักษร')

const filterOptionSchema = z.object({ id, name })

const filterAttrSchema = z.object({
    id,
    name,
    options: z.array(filterOptionSchema)
})

const isDistinct = (item: { id?: number }[]) => {
    const ids = item.map((i) => i.id).filter((i) => i !== undefined);
    return new Set(ids).size === ids.length;
}

// ตำแหน่งของชื่อที่ซ้ำกับรายการก่อนหน้า (ไม่สนตัวพิมพ์เล็กใหญ่ ให้ตรงกับ backend)
const duplicateNameIndexes = (items: { name: string }[]) => {
    const names = items.map((item) => item.name.toLowerCase())
    return names.flatMap((name, index) => names.indexOf(name) < index ? [index] : [])
}

export const filterGroupSchemaUpdate = z.object({
    attrs: z.array(filterAttrSchema)
}).superRefine(({ attrs }, ctx) => { // superRefine => custom validation
    const optionss = attrs.flatMap((attr) => attr.options)
    if (!isDistinct(attrs)) ctx.addIssue({ code: 'custom', path: ['attrs'], message: 'id ของ attr ซ้ำ' })
    if (!isDistinct(optionss)) ctx.addIssue({ code: 'custom', path: ['attrs'], message: 'id ของ option ซ้ำ' })

    duplicateNameIndexes(attrs).forEach((attrIndex) => {
        ctx.addIssue({ code: 'custom', path: ['attrs', attrIndex, 'name'], message: 'ชื่อหัวข้อซ้ำ' })
    })

    attrs.forEach((attr, attrIndex) => {
        duplicateNameIndexes(attr.options).forEach((optionIndex) => {
            ctx.addIssue({ code: 'custom', path: ['attrs', attrIndex, 'options', optionIndex, 'name'], message: 'ชื่อตัวเลือกซ้ำ' })
        })
    })
})

type FilterAttr = z.infer<typeof filterAttrSchema>

export type FilterGroupUpdate = z.infer<typeof filterGroupSchemaUpdate>

export interface FilterGroup {
    id: number,
    product_type_id: number,
    product_type_name: string,
    attrs: FilterAttr[],
    created_at: string,
    updated_at: string
}

export interface FilterGroupData {
    data: FilterGroup,
    message: string,
    success: boolean,
}

export interface FilterGroupDatas {
    data: FilterGroup[],
    message: string,
    success: boolean,
    meta: Meta
}

export interface FetchFilterGroupParams {

    page: number,
    perPage: number,
    sortBy: 'product_type_name' | 'id',
    sortOrder: 'asc' | 'desc',
    search: string
}