interface NavFieldProps {
  text: string;
  startIcon: React.ReactElement;
}

export default function NavField(props: NavFieldProps) {
  return (
    <div className="flex gap-3 items-center group px-4 py-3 rounded-xl transition-all hover:bg-blue-50 cursor-pointer">
      <div className="text-slate-500 group-hover:text-blue-600 transition-colors">
        {props.startIcon}
      </div>
      <span className="text-lg font-medium text-slate-700 group-hover:text-blue-700 transition-colors">
        {props.text}
      </span>
    </div>
  );
}
