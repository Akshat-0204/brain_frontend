interface TagsProps {
    tagTypes : "Productivity" | "Tech & Tools" | "Mindset" | "Learning & Skills" | "Workflows" | "Inspiration"
}

export function Tags(props : TagsProps){
return <div className="px-3 py-1 text-lg bg-blue-100 rounded-2xl text-blue-500 font-mono font-semibold">
    #{props.tagTypes}
</div>
}