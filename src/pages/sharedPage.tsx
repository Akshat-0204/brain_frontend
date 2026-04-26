import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Card from "../components/CardUI/card";

function SharedPage() {
  useParams();
  const location = useLocation();
  const [sharedData, setShareData] = useState<any[]>([]);

  useEffect(() => {
    //get data from location state
    if (location?.state.shared) {
      setShareData(location.state.shared);
    } else {
      //agar state nahi mila , try to get it from url me params
      const queryParams = new URLSearchParams(location.search);
      const dataParams = queryParams.get("data");
      if (dataParams) {
        try {
          const decodedData = JSON.parse(decodeURIComponent(dataParams));
          setShareData(decodedData);
        } catch (error) {
          console.log("Failed to parse shared data", error);
        }
      }
    }
  }, [location]);

  return (
    <div>
      <div className="bg-slate-200 w-full min-h-screen">
        <div className="flex justify-between">
          <div className="font-bold text-3xl mt-4 ml-8">
            Shared Content By Second Brain...
          </div>
        </div>
        <div className="ml-7 mt-6 flex flex-wrap gap-x-3 gap-y-5">
          {sharedData.length > 0 ? (
            sharedData.map((item: any, idx: number) => (
              <Card
                key={idx}
                icon={item.contentType}
                tag={item.tag}
                title={item.title}
                link={item.link}
              />
            ))
          ) : (
            <div className="text-2xl font-semibold">
              No shared content found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SharedPage;
