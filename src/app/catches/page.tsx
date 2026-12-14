import CatchesService from "@/services/catches";
import type { Catch } from "@/data/schema";
import { clsx } from "clsx";

const CatchCard = ({ catchItem }: { catchItem: Catch }) => {
  return (
    <div
      className={clsx("border p-4 rounded shadow mb-4 w-full text-gray-700", {
        "bg-green-300": catchItem.released,
        "bg-blue-300": !catchItem.released,
      })}
    >
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold">{catchItem.species}</h2>
        <p>
          Date Caught: {new Date(catchItem.dateCaught).toLocaleDateString()}
        </p>
      </div>
      <p>Location: {catchItem.location}</p>
      <div className="flex justify-between items-center mb-2">
        <p>Weight: {catchItem.weight} lbs</p>
        <p>Length: {catchItem.length} inches</p>
      </div>
      <div className="flex justify-between items-center mb-2">
        <p>Lure: {catchItem.lure ?? "Not specified"}</p>
        <p>Bait: {catchItem.bait ?? "Not specified"}</p>
      </div>
    </div>
  );
};
const CatchesPage = async () => {
  const catchesService = new CatchesService();

  const catches: Catch[] = await catchesService.getAllCatches();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-2xl font-bold">Catches</h1>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        {catches.length === 0 ? (
          <p>
            No catches found. You can add a new catch using the "New Catch" link
            in the header.
          </p>
        ) : (
          <>
            {catches.map((catchItem, index) => (
              <CatchCard key={index} catchItem={catchItem} />
            ))}
          </>
        )}
      </main>
    </div>
  );
};

export default CatchesPage;
