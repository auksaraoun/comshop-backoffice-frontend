import { AlertError } from "@/components/AlertError"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import api from "@/lib/api"
import { BrandMutateSchema, type BrandMutate } from "@/types/brand.type"
import type { ResponseError } from "@/types/util.type"
import { handleApiError } from "@/utils/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { IconPlus } from "@tabler/icons-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { isAxiosError } from "axios"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

export function BrandCreate() {

    const [serverErrors, setServerErrors] = useState<ResponseError | undefined>()
    const [openDialog, setOpenDialog] = useState(false)

    const { register, handleSubmit, reset, formState: { errors } } = useForm<BrandMutate>({
        resolver: zodResolver(BrandMutateSchema),
        defaultValues: {
            name: ""
        }
    })

    const handleCloseDialog = () => {
        setOpenDialog(false)
        reset()
        setServerErrors(undefined)
    }

    const handleOpenDialog = () => {
        setOpenDialog(true)
    }

    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: async (data: BrandMutate) => {
            await api.post('/api/brands', data)
        },
        onSuccess: () => {
            handleCloseDialog()
            toast.success("เพิ่มข้อมูล Brand สำเร็จ", { position: "top-center" })
            queryClient.invalidateQueries({ queryKey: ['Brands'] })
        },
        onError: (errors) => {
            if (isAxiosError(errors) && errors.response?.status === 422) {
                setServerErrors(errors.response.data)  // ใช้ .data แทน .response 
            } else {
                handleApiError(errors)
            }
        }
    })

    const onSubmit = (data: BrandMutate) => {
        setServerErrors(undefined)
        mutate(data)
    }

    return (
        <Dialog open={openDialog} >
            <DialogTrigger asChild>
                <Button onClick={handleOpenDialog} variant="secondary" size="sm" className="bg-primary cursor-pointer hover:bg-primary/90 w-full" >
                    <IconPlus />Brand
                </Button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-sm"
                showCloseButton={false}
            >
                <DialogHeader>
                    <DialogTitle className='flex' >
                        เพิ่ม Brand
                    </DialogTitle>
                    <DialogDescription>
                        เพิ่ม Brand ใหม่เข้าสู่ระบบ
                    </DialogDescription>
                </DialogHeader>

                {serverErrors && serverErrors.errors && <AlertError errors={serverErrors.errors} />}

                <form className='grid gap-y-4' onSubmit={handleSubmit(onSubmit)} >
                    <FieldGroup className='gap-4' >
                        <Field data-invalid={!!errors.name} >
                            <Label className='gap-1' htmlFor="name-add">ชื่อ<div className='text-destructive' >*</div></Label>
                            <Input
                                {...register("name")}
                                aria-invalid={!!errors.name}
                                id="name-add"
                            />
                            {errors.name && <FieldError errors={[errors.name]} />}
                        </Field>
                    </FieldGroup>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button onClick={handleCloseDialog} disabled={isPending} variant="outline">ยกเลิก</Button>
                        </DialogClose>
                        <Button disabled={isPending} className="cursor-pointer" type="submit">
                            {isPending
                                ? (
                                    <>
                                        <Spinner />
                                        กำลังบันทึก...
                                    </>
                                )
                                : 'บันทึก'
                            }
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog >
    )
}