import { AlertError } from "@/components/AlertError";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import api from "@/lib/api";
import { BrandMutateSchema, type Brand, type BrandData, type BrandMutate } from "@/types/brand.type";
import type { ResponseError } from "@/types/util.type";
import { handleApiError } from "@/utils/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconDeviceFloppy, IconEdit } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export function BrandEdit({ brand }: { brand: Brand }) {

    const [openDialog, setOpenDialog] = useState<boolean>(false)

    const [isFetching, setisFetching] = useState<boolean>(false)

    const [serverErrors, setServerErrors] = useState<ResponseError | undefined>()

    const { register, handleSubmit, reset, formState: { errors } } = useForm<BrandMutate>({
        resolver: zodResolver(BrandMutateSchema),
        defaultValues: {
            name: brand.name
        },
    })

    const queryClient = useQueryClient()

    const handleOpenDialog = async () => {
        setisFetching(true)
        try {
            const response = await api.get<BrandData>(`/api/brands/${brand.id}`)
            reset({ name: response.data.data.name })
            setOpenDialog(true)
        } catch (error) {
            handleApiError(error)
        } finally {
            setisFetching(false)
        }
    }

    const { mutate, isPending } = useMutation({
        mutationFn: async (data: BrandMutate) => {
            await api.put(`/api/brands/${brand.id}`, data)
        },
        onSuccess: () => {
            toast.success("แก้ไข Brand สำเร็จ!", { position: "top-center" })
            queryClient.invalidateQueries({ queryKey: ['Brands'] })
            setOpenDialog(false)
        },
        onError: (error) => {
            if (isAxiosError(error) && error.response?.status === 422) {
                setServerErrors(error.response.data)
            } else {
                handleApiError(error)
            }
        }
    })

    const onSubmit = (data: BrandMutate) => {
        setServerErrors(undefined)
        mutate(data)
    }

    const handleCloseDialog = () => {
        setOpenDialog(false)
        setServerErrors(undefined)
    }

    return (
        <>
            <Button
                disabled={isFetching}
                onClick={handleOpenDialog}
                variant="secondary"
                size="sm"
                className="bg-warning cursor-pointer hover:bg-warning/90 px-1 min-w-[70.1px]"
            >
                {isFetching ? <Spinner /> : <><IconEdit />แก้ไข</>}
            </Button>
            <Dialog
                open={openDialog}
            >
                <DialogContent
                    className="sm:max-w-sm"
                    showCloseButton={false}
                >

                    <DialogHeader>
                        <DialogTitle className='flex' >
                            แก้ไข Brand
                        </DialogTitle>
                        <DialogDescription>
                            แก้ไข Brand ในระบบ
                        </DialogDescription>
                    </DialogHeader>

                    <Field>
                        {serverErrors?.errors && <AlertError errors={serverErrors.errors} />}
                    </Field>

                    <form className='grid gap-y-4' onSubmit={handleSubmit(onSubmit)} >
                        <FieldGroup className='gap-4' >
                            <Field data-invalid={!!errors.name} >
                                <Label className='gap-1' htmlFor="name-edit">ชื่อ<div className='text-destructive' >*</div></Label>
                                <Input
                                    {...register("name")}
                                    aria-invalid={!!errors.name}
                                    id="name-edit"
                                />
                                {errors.name && <FieldError errors={[errors.name]} />}
                            </Field>
                        </FieldGroup>

                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" onClick={handleCloseDialog} disabled={isPending} variant="outline">ยกเลิก</Button>
                            </DialogClose>
                            <Button className="cursor-pointer" type="submit" disabled={isPending} >
                                {(isPending
                                    ? (
                                        <>
                                            <Spinner />
                                            Loading
                                        </>
                                    )
                                    : (
                                        <>
                                            <IconDeviceFloppy />
                                            บันทึก
                                        </>
                                    ))}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    )
}