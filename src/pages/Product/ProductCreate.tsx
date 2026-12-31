import { DropzoneImageMultiple } from "@/components/DropzoneImageMultiple";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import api from "@/lib/api";
import type { Brand, BrandsAll } from "@/types/brand.type";
import type { ProductType, ProductTypesAll } from "@/types/product-type.type";
import { ProductStoreSchema, type ProductStore } from "@/types/product.type";
import { handleApiError } from "@/utils/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconDeviceFloppy } from "@tabler/icons-react";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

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

    const { register, control, handleSubmit, formState: { errors } } = useForm<ProductStore>({
        resolver: zodResolver(ProductStoreSchema),
        defaultValues: {
            images: [],
            brand_id: "",
            product_type_id: "",
            name: "",
            warranty: 1,
            status: 'inactive'
        }
    })

    console.log(errors);


    const onSubmit = (data: ProductStore) => {
        console.log(data);
    }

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
            <form onSubmit={handleSubmit(onSubmit)} >

                <Controller
                    name="images"
                    control={control}
                    render={({ field }) => (
                        <DropzoneImageMultiple
                            maxFiles={12}
                            files={field.value}
                            setFiles={field.onChange}
                            dragText="เพิ่มได้สูงสุด 12 รูป"
                        />
                    )}
                />

                <FieldGroup>
                    <FieldSet>
                        <Field>
                            <Label>ประเภทสินค้า<span className="text-danger" >*</span></Label>
                            <Controller
                                name="product_type_id"
                                control={control}
                                render={({ field }) => (
                                    <Select value={field.value} onValueChange={field.onChange} >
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
                                )}
                            />
                        </Field>
                        <Field>
                            <Label>แบรนด์สินค้า<span className="text-danger" >*</span></Label>
                            <Controller
                                name="brand_id"
                                control={control}
                                render={({ field }) => (
                                    <Select value={field.value} onValueChange={field.onChange} >
                                        <SelectTrigger>
                                            <SelectValue placeholder="เลือกประเภทสินค้า" />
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
                                )}
                            />
                        </Field>
                        <Field>
                            <Label>ชื่อสินค้า<span className="text-danger" >*</span></Label>
                            <Input
                                {...register('name')}
                            />
                        </Field>
                        <Field>
                            <Label>ประกัน (ปี)<span className="text-danger" >*</span></Label>
                            <Input
                                {...register('warranty')}
                                type="text"
                                onChange={(e) => {
                                    e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '')
                                }}
                            />
                        </Field>
                        <Field>
                            <Label>สถานะ<span className="text-danger" >*</span></Label>
                            <Controller
                                name="status"
                                control={control}
                                render={({ field }) => (
                                    <Select value={field.value} onValueChange={field.onChange} >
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
                                )}
                            />
                        </Field>
                    </FieldSet>
                </FieldGroup>

                <div className="flex justify-center mt-10" >
                    <Button
                        variant="default"
                        type="submit"
                    >
                        <IconDeviceFloppy />บันทึก
                    </Button>
                </div>

            </form>
        </>
    )
}