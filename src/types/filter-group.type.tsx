import { z } from "zod";
import type { Meta } from "./util.type";

const id = z.number().int().optional()
const name = z.string().trim().min(1).max(255)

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

export const filterGroupSchemaUpdate = z.object({
    attrs: z.array(filterAttrSchema)
}).superRefine(({ attrs }, ctx) => { // superRefine => custom validation
    const optionss = attrs.flatMap((attr) => attr.options)
    if (!isDistinct(attrs)) ctx.addIssue({ code: 'custom', path: ['attrs'], message: 'id ของ attr ซ้ำ' })
    if (!isDistinct(optionss)) ctx.addIssue({ code: 'custom', path: ['attrs'], message: 'id ของ option ซ้ำ' })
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