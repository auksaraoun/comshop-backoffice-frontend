import z from "zod"
import type { Meta } from "./util.type"

export interface Brand {
    id: number,
    name: string,
    admin_id: number,
    created_at: string,
    updated_at: string
}

export interface BrandsData {
    data: Brand[],
    message: string,
    meta: Meta,
    success: boolean
}

export interface BrandData {
    data: Brand,
    message: string,
    success: boolean
}

export const BrandMutateSchema = z.object({
    name: z.string().trim().min(1, { message: "จำเป็นต้องระบุ" }).max(255, { message: "ความยาวชื่อต้องไม่เกิน 255 ตัวอักษร" })
})

export type BrandMutate = z.infer<typeof BrandMutateSchema>

export interface FetchBrandParams {
    perPage: number,
    page: number,
    search: string,
    sortBy: 'id' | 'name',
    sortOrder: 'asc' | 'desc'
}

export interface BrandsAll {
    data: Brand[],
    message: string,
    success: true
}