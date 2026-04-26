import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function Modal(props: {
  onClick: () => void;
  setModal: (value: boolean) => void;
  setReloadData: () => void;
}) {
  const navigate = useNavigate();

  const modalRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);

  const [tag, setTag] = useState("Productivity");
  const [category, setCategory] = useState("Youtube");
  const mapTags = [
    "Productivity",
    "Tech and Tools",
    "Mindset",
    "Learning and Skills",
    "Workflows",
    "Inspiration",
  ] as const;

  async function submitData() {
    props.setModal(false);
    if (
      linkRef.current?.value.trim() === "" ||
      titleRef.current?.value.trim() === ""
    ) {
      alert("Please fill in all the values");
      return;
    }

    const data = {
      link: linkRef.current?.value || "",
      contentType: category,
      title: titleRef.current?.value || "",
      tag,
    };

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Token not fetched, login first");
        navigate("/");
        return;
      }

      const BACKEND_URL =
        import.meta.env.VITE_BACKEND_URL || "https://brain-backend-1-g2q8.onrender.com";
      await fetch(`${BACKEND_URL}/api/v1/addContent`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          token: token,
        },
        credentials: "include",
        body: JSON.stringify(data),
      });

      props.setReloadData();
      alert("Content added");
    } catch (error) {
      console.log("Error while sending data");
    }
  }

  interface CardProps {
    tag:
      | "Productivity"
      | "Tech and Tools"
      | "Mindset"
      | "Learning and Skills"
      | "Workflows"
      | "Inspiration";
    onClick: () => void;
  }

  const ModalTag1 = (props: CardProps) => {
    return (
      <button
        className="px-2 py-1 text-xl bg-blue-300 text-blue-600-500 rounded-lg hover:bg-blue-400"
        onClick={props.onClick}
      >
        {props.tag}
      </button>
    );
  };

  const ModalTag2 = (props: CardProps) => {
    return (
      <button
        className="px-2 py-1 text-xl bg-blue-300 text-blue-600-500 rounded-lg hover:bg-blue-400"
        onClick={props.onClick}
      >
        {props.tag}
      </button>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        ref={modalRef}
        onClick={props.onClick}
        className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-8 animate-fadeIn flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3 mb-2">
          <div className="text-2xl font-bold text-gray-800">Add Content</div>
          <button
            onClick={props.onClick}
            className="text-gray-400 hover:text-red-500 text-xl font-bold px-2 py-1 rounded transition-colors duration-200"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Title Input */}
        <div>
          <input
            ref={titleRef}
            type="text"
            placeholder="Title"
            maxLength={20}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
          />
        </div>

        {/* Link Input */}
        <div>
          <input
            ref={linkRef}
            type="text"
            required
            placeholder="Link"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
          />
        </div>

        {/* Tags */}
        <div className="text-base font-medium text-gray-700">Choose Tag:</div>
        <div className="flex flex-wrap gap-2">
          {mapTags.map((t) =>
            tag === t ? (
              <ModalTag2 key={t} tag={t} onClick={() => setTag(t)} />
            ) : (
              <ModalTag1 key={t} tag={t} onClick={() => setTag(t)} />
            ),
          )}
        </div>

        {/* Category */}
        <div className="text-base font-medium text-gray-700 mt-2">
          Choose Category:
        </div>
        <div className="flex gap-3 mt-1">
          <button
            onClick={() => setCategory("Youtube")}
            className={`px-4 py-2 rounded-lg font-semibold border transition-colors duration-200 ${category === "Youtube" ? "bg-red-100 border-red-400 text-red-600" : "bg-gray-100 border-gray-300 text-gray-700 hover:bg-red-50"}`}
          >
            Youtube
          </button>
          <button
            onClick={() => setCategory("Twitter")}
            className={`px-4 py-2 rounded-lg font-semibold border transition-colors duration-200 ${category === "Twitter" ? "bg-blue-100 border-blue-400 text-blue-600" : "bg-gray-100 border-gray-300 text-gray-700 hover:bg-blue-50"}`}
          >
            Twitter
          </button>
          <button
            onClick={() => setCategory("Notion")}
            className={`px-4 py-2 rounded-lg font-semibold border transition-colors duration-200 ${category === "Notion" ? "bg-black border-black text-white" : "bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200"}`}
          >
            Notion
          </button>
        </div>

        {/* Submit */}
        <button
          onClick={submitData}
          className="w-full mt-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg shadow transition-colors duration-200 text-lg"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default Modal;
