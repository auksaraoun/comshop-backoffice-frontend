export function TableLoading() {
    return (
        <div className="absolute size-full z-[999999] flex items-start justify-center bg-background/60 pt-10 backdrop-blur-[1px]" >
            <span className="rounded-md border bg-background px-3 py-1.5 text-sm shadow-sm">
                กำลังอัปเดตข้อมูล...
            </span>
        </div>
    )
}