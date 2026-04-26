import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/CardUI/card";
import SideNavBar from "../components/SidebarUI/sideBar";
import ButtonUI from "../components/ButtonUI/button";
import ShareIcon from "../components/icons/shareIcon";
import PlusIcon from "../components/icons/plusIcon";
import Modal from "../components/ModalUi/modal";

function Homepage() {
  const navigate = useNavigate();
  const [modal, setModal] = useState(false);
  const [reloadData, setReloadData] = useState(false);
  const [loading, setLoading] = useState(false);
  const [allData, setAllData] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchingData();
  }, [reloadData]);

  async function fetchingData() {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first");
        navigate("/");
        return;
      }

      const BACKEND_URL =
        import.meta.env.VITE_BACKEND_URL || "https://brain-backend-1-g2q8.onrender.com";
      const res = await fetch(`${BACKEND_URL}/api/v1/content`, {
        method: "GET",
        headers: { token },
        credentials: "include",
      });

      const jsonData = await res.json();
      setAllData(jsonData.data || []);
    } catch (error) {
      console.error("Error while fetching data:", error);
    } finally {
      setLoading(false);
    }
  }

  const filteredData =
    filter === "All"
      ? allData
      : allData.filter((item) => item.contentType === filter);

  async function share() {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      if (!token || !userId) {
        alert("Please login first");
        navigate("/");
        return;
      }

      // Generate a simple share link (just example logic, could be refined)
      const shareLink = `${window.location.origin}/share/${userId}`;
      await navigator.clipboard.writeText(shareLink);
      alert("Shareable link copied to clipboard!");
    } catch (error) {
      console.error("Error sharing:", error);
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideNavBar
        data1={allData}
        setDataShow={setFilter}
        setData={() => {}}
        setYTData={() => {}}
        setNotionData={() => {}}
      />

      <main className="flex-1 ml-72 p-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-1">
              {filter === "All" ? "All Notes" : `${filter} Notes`}
            </h1>
            <p className="text-slate-500 font-medium">
              Capture and organize your thoughts.
            </p>
          </div>
          <div className="flex gap-3">
            <ButtonUI
              variant="secondary"
              size="lg"
              text="Share Brain"
              startIcon={<ShareIcon />}
              onClick={share}
            />
            <ButtonUI
              variant="primary"
              size="lg"
              text="Add Content"
              startIcon={<PlusIcon />}
              onClick={() => setModal(true)}
            />
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-slate-400">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            <p className="font-medium">Loading your second brain...</p>
          </div>
        ) : filteredData.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fadeIn">
            {filteredData.map((item: any, idx: number) => (
              <Card
                key={item._id || idx}
                icon={item.contentType}
                tag={item.tag}
                title={item.title}
                link={item.link}
                reload={() => setReloadData(!reloadData)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 bg-white rounded-3xl border border-dashed border-slate-300 transition-all">
            <div className="text-slate-400 text-6xl mb-4"></div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">
              Your second brain is empty
            </h3>
            <p className="text-slate-500 mb-6">Add your first content</p>
            <ButtonUI
              variant="primary"
              size="lg"
              text="Add Content"
              startIcon={<PlusIcon />}
              onClick={() => setModal(true)}
            />
          </div>
        )}
      </main>

      {modal && (
        <Modal
          onClick={() => setModal(false)}
          setModal={setModal}
          setReloadData={() => setReloadData(!reloadData)}
        />
      )}
    </div>
  );
}

export default Homepage;
