import z from "zod"

export const ProductStoreSchema = z.object({
    images: z.array(z.instanceof(File)),
    brand_id: z.string().min(1, { message: "จำเป็นต้อระบุ" }),
    product_type_id: z.string().min(1, { message: "จำเป็นต้อระบุ" }),
    name: z.string().min(1, { message: "จำเป็นต้องระบุ" }).max(255, { message: "ตัวอักษรต้องไม่เกิน 255 ตัวอักษร" }),
    warranty: z.coerce.number<number>().min(1).nonnegative(),
    status: z.enum(['active', 'inactive'])
})

export type ProductStore = z.infer<typeof ProductStoreSchema>