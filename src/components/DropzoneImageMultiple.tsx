import { useDropzone } from "react-dropzone";
import { Button } from "./ui/button";
import { IconX } from "@tabler/icons-react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type DropzoneParameter = {
    files: File[],
    setFiles: React.Dispatch<React.SetStateAction<File[]>>
    dragText?: string
    maxFiles?: number
    gridClassName?: string
}

export function DropzoneImageMultiple({
    dragText = "คลิกหรือลากไฟล์มาวางเพื่ออัพโหลด",
    maxFiles,
    files,
    setFiles,
    gridClassName
}: DropzoneParameter) {

    const getKey = (file: File) => `${file.name}-${file.lastModified}`

    const { getRootProps, getInputProps, } = useDropzone({
        accept: { "image/*": [] },
        onDrop: (acceptedFiles: File[]) => {

            const unionFiles = [
                ...new Map([...files, ...acceptedFiles].map(item => [getKey(item), item])).values()
            ];

            const newFiles = maxFiles && maxFiles > 0 ? unionFiles.slice(0, maxFiles) : unionFiles

            setFiles(newFiles)

        }
    })

    const removeFile = (index: number) => {

        const newFiles = files.filter((f, i) => i !== index)
        setFiles(newFiles)
    }

    return (
        < div className="flex flex-col gap-6 my-8" >
            <div {...getRootProps({ className: "dropzone border-dashed border-2 group border-gray-600 hover:border-gray-600/70 cursor-pointer p-10" })}>
                <input {...getInputProps()} />
                <div className="text-center text-gray-600 group-hover:text-gray-600/70" >
                    {dragText}
                </div>
            </div>
            <div className={cn("grid grid-cols-2 xl:grid-cols-12 gap-4", gridClassName)} >
                {files.map((file, index) =>
                (
                    <div className="relative" key={getKey(file)}>
                        <Button variant="destructive"
                            size="icon"
                            type="button"
                            className="rounded-full w-7 h-7 absolute -top-3 -right-3 hover:brightness-90"
                            onClick={() => removeFile(index)}
                        >
                            <IconX className="size-5" />
                        </Button>
                        <ImagePreview file={file} />
                    </div>
                ))}
            </div>
        </div >

    );
}

function ImagePreview({ file }: { file: File }) {
    const imgRef = useRef<HTMLImageElement>(null)

    useEffect(() => {

        const img = imgRef.current

        if (!img) return

        const url = URL.createObjectURL(file)
        img.src = url

        return () => URL.revokeObjectURL(url)

    }, [file])

    return (
        <img ref={imgRef} className="w-full h-auto aspect-square object-cover" alt="product-preview" />
    )
}