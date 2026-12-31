import { Field, FieldGroup, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import api from "@/lib/api";
import type { Brand, BrandsAll } from "@/types/brand.type";
import type { ProductType, ProductTypesAll } from "@/types/product-type.type";
import { handleApiError } from "@/utils/utils";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";

const fetchBrands = async (setBrands: React.Dispatch<React.SetStateAction<Brand[]>>) => {
    try {
        const response = await api.get<BrandsAll>('/api/brands/all');
        setBrands(response.data.data)
    } catch (error) {
        if (isAxiosError(error)) handleApiError(error)
    }
}

const fetchProductTypes = async (setProductTypes: React.Dispatch<React.SetStateAction<ProductType[]>>) => {
    try {
        const response = await api.get<ProductTypesAll>('/api/product-types/all');
        setProductTypes(response.data.data)
    } catch (error) {
        if (isAxiosError(error)) handleApiError(error)
    }
}

export function ProductCreate() {

    const [brands, setBrands] = useState<Brand[]>([])

    const [productTypes, setProductTypes] = useState<ProductType[]>([])

    useEffect(() => {
        fetchBrands(setBrands)
        fetchProductTypes(setProductTypes)
    }, [])

    return (
        <>
            <div className="mb-4" >
                <div className="flex flex-col mb-2" >
                    <h2 className="font-bold text-2xl" >เพิ่ม Product</h2>
                </div>
            </div>
            <form>
                <FieldGroup>
                    <FieldSet>
                        <Field>
                            <Label>ประเภทสินค้า<span className="text-danger" >*</span></Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="เลือกประเภทสินค้า" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {productTypes.map((product_type) => (
                                            <SelectItem key={`product_type_${product_type.id}`} value={`product_type_${product_type.id}`}>
                                                {product_type.name}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field>
                            <Label>แบรนด์สินค้า<span className="text-danger" >*</span></Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="เลือกแบรนด์สินค้า" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {brands.map((brand) => (
                                            <SelectItem key={`brand_${brand.id}`} value={`brand_${brand.id}`}>
                                                {brand.name}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field>
                            <Label>ชื่อสินค้า<span className="text-danger" >*</span></Label>
                            <Input />
                        </Field>
                        <Field>
                            <Label>ประกัน (ปี)<span className="text-danger" >*</span></Label>
                            <Input
                                type="text"
                                onChange={(e) => {
                                    e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '')
                                }}
                            />
                        </Field>
                        <Field>
                            <Label>สถานะ<span className="text-danger" >*</span></Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="เลือกสถานะ" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectItem key="active" value="active">
                                            เปิด
                                        </SelectItem>
                                        <SelectItem key="inactive" value="inactive">
                                            ปิด
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                    </FieldSet>
                </FieldGroup>
            </form>
        </>
    )
}