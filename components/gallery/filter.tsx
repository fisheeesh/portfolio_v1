import { RiHeart2Fill } from "react-icons/ri";

interface Props {
    activeFilter: string;
    handleFilter: (filter: string) => void;
}

const Filter = ({ activeFilter, handleFilter }: Props) => {
    return (
        <div className="flex flex-wrap justify-center py-4 px-8 gap-2" >
            {["All", "Design", "Next", "React", "Vue", "Backend"].map((filter) => {
                const isActive = activeFilter === filter;

                return (
                    <button
                        key={filter}
                        className={`inline-flex cursor-pointer items-center rounded-full border px-4 py-1.5 text-[15px] font-medium leading-normal transition duration-200 ${isActive
                            ? "border-[#1f63e6] bg-[#1f63e6] text-white"
                            : "border-[#e4e6ee] bg-white text-[#34353f] hover:border-[#a9c6f7] hover:text-[#1f5fcc]"
                            }`}
                        onClick={() => handleFilter(filter)}
                        aria-label="Filter options"
                    >
                        {filter === "All" ? (
                            <RiHeart2Fill className={isActive ? "text-white" : "text-brand"} size="1.1rem" aria-hidden="true" />
                        ) : filter}
                    </button>
                );
            })}
        </div>
    );
};

export default Filter;

