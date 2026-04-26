import { useNavigate } from "react-router-dom";
import All from "../icons/all";
import AppLogo from "../icons/Applogo";
import NotionIcon from "../icons/notionIcon";
import YoutubeIcon from "../icons/youtubeIcon";
import NavField from "./NavField";

interface SideNavBarProps {
  data1: any;
  setData: any;
  setYTData: any;
  setNotionData: any;
  setDataShow: any;
}

export default function SideNavBar(props: SideNavBarProps) {
  const navigate = useNavigate();

  function ytube() {
    const ytData = props.data1.filter(
      (item: any) => item.contentType === "Youtube",
    );
    props.setYTData(ytData);
    props.setDataShow("Youtube");
  }

  function notion() {
    const notionData = props.data1.filter(
      (item: any) => item.contentType === "Notion",
    );
    props.setYTData(notionData);
    props.setDataShow("Notion");
  }

  function all() {
    props.setDataShow("All");
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <div className="w-72 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3 border-b border-slate-50">
        <AppLogo />
        <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Second Brain
        </span>
      </div>

      <div className="flex-1 py-6 px-4 space-y-2">
        <div
          onClick={all}
          className="cursor-pointer transition-all active:scale-95"
        >
          <NavField text="All Content" startIcon={<All />} />
        </div>
        <div
          onClick={notion}
          className="cursor-pointer transition-all active:scale-95"
        >
          <NavField text="Notion" startIcon={<NotionIcon />} />
        </div>
        <div
          onClick={ytube}
          className="cursor-pointer transition-all active:scale-95"
        >
          <NavField text="YouTube" startIcon={<YoutubeIcon />} />
        </div>
      </div>

      <div className="p-4 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-red-500 hover:bg-red-50 transition-colors font-medium"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          Logout
        </button>
      </div>
    </div>
  );
}
