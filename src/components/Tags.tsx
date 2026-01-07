import { Tag } from "@/pages/api/tags";
import Label from "./ui/Label";

function Tags({
  universes,
}: {
  universes: {
    data: Tag[];
  };
}) {
  return (
    <section className="shadow-light bg-black max-h-[88vh] p-6 mt-5 ml-5 overflow-hidden w-78 rounded-2xl hidden md:block">
      <div className="text-xl font-bold pb-2">Universes</div>
      <ul
        className="h-full overflow-scroll pt-2"
        style={{ scrollbarWidth: "none" }}
      >
        {universes?.data?.map((tag, idx) => (
          <li
            key={idx}
            className="cursor-pointer flex justify-between items-center mb-2 last:mb-0"
          >
            <Label>{`#${tag.name}`}</Label>
            <span className="text-[10px] text-disabled">{`${tag.amount}M souls`}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Tags;
