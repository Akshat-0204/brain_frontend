import { useNavigate } from "react-router-dom";
import DeleteIcon from "../icons/deleteIcon";
import DocumentIcon from "../icons/documentIcon";
import { Tags } from "./tags";
import { format } from "date-fns";
import { type JSX, useEffect, useState } from "react";
import NotionIcon from "../icons/notionIcon";
import TwitterIcon from "../icons/twitterIcon";
import YoutubeIcon from "../icons/youtubeIcon";

interface CardProps {
  title: string;
  icon: "Youtube" | "Twitter" | "Notion";
  tag:
    | "Productivity"
    | "Tech & Tools"
    | "Mindset"
    | "Learning & Skills"
    | "Workflows"
    | "Inspiration";
  link: string;
  reload?: () => void;
}

function Card(props: CardProps) {
  const navigate = useNavigate();
  const date = format(new Date(), "dd mm yyyy");
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  let contentPreview: JSX.Element = (
    <p className="text-gray-500">No content preview available</p>
  );

  const getYoutubeId = (url: string): string | null => {
    const regularFormat = url.split("v=");
    if (regularFormat.length > 1) {
      const videoId = regularFormat[1].split("&")[0];
      return videoId;
    }

    const shortFormat = url.split("youtu.be/");
    if (shortFormat.length > 1) {
      const videoId = shortFormat[1].split("?")[0];
      return videoId;
    }

    return null;
  };

  if (props.icon === "Notion") {
    contentPreview = (
      <a
        href={props.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center py-8 hover:bg-slate-100 transition-colors"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="p-3 rounded-full bg-white shadow-sm ring-1 ring-slate-200">
            <NotionIcon />
          </div>
          <span className="text-xs font-medium text-slate-400">
            View Notion Doc
          </span>
        </div>
      </a>
    );
  } else if (props.icon === "Twitter") {
    contentPreview = (
      <a
        href={props.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center py-8 hover:bg-slate-100 transition-colors"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="p-3 rounded-full bg-white shadow-sm ring-1 ring-slate-200 text-blue-400">
            <TwitterIcon />
          </div>
          <span className="text-xs font-medium text-slate-400">View Tweet</span>
        </div>
      </a>
    );
  } else if (props.icon === "Youtube") {
    contentPreview = (
      <a
        href={props.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative group/yt hover:opacity-90 transition-opacity"
      >
        {thumbnail ? (
          <div className="relative aspect-video">
            <img
              src={thumbnail}
              alt="YouTube thumbnail"
              className="w-full h-full object-cover transition-transform group-hover/yt:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-red-600 text-white rounded-full p-2.5 shadow-lg group-hover/yt:bg-red-700 transition-colors scale-90 group-hover/yt:scale-100 transform duration-300">
                <YoutubeIcon />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 gap-2 bg-slate-50">
            <div className="text-red-600">
              <YoutubeIcon />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Watch Video
            </span>
          </div>
        )}
      </a>
    );
  }

  useEffect(() => {
    const videoId = getYoutubeId(props.link);
    if (videoId) {
      setThumbnail(`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`);
    } else {
      setThumbnail(null);
    }
  }, [props.link]);

  async function deleteHandle() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Login first!");
        navigate("/");
        return;
      }

      const BACKEND_URL =
        import.meta.env.VITE_BACKEND_URL || "https://brain-backend-1-g2q8.onrender.com";
      const res = await fetch(`${BACKEND_URL}/api/v1/delete/${props.title}`, {
        method: "DELETE",
        headers: { token },
        credentials: "include",
      });

      if (res.ok) {
        props.reload && props.reload();
      }
    } catch (error) {
      console.error("Error occured: ", error);
    }
  }

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 p-5 w-full sm:w-[320px] flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex gap-3 items-center overflow-hidden">
          <div className="p-2 rounded-lg bg-slate-50 text-slate-600">
            <DocumentIcon />
          </div>
          <h3 className="font-bold text-lg text-slate-800 truncate">
            {props.title}
          </h3>
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={deleteHandle}
            className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
          >
            <DeleteIcon />
          </button>
        </div>
      </div>

      {/* Preview Content */}
      <div className="rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
        {contentPreview}
      </div>

      {/* Footer */}
      <div className="mt-auto space-y-4">
        <div className="flex flex-wrap gap-2">
          <Tags tagTypes={props.tag} />
        </div>
        <div className="pt-3 border-t border-slate-50 flex justify-between items-center text-[12px] text-slate-400 font-medium">
          <span>Added: {date}</span>
        </div>
      </div>
    </div>
  );
}

export default Card;
