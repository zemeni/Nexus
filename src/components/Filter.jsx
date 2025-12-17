import locations from "../data/location";

export default function Filter({
                                   selectedLocation,
                                   onLocationSelect,
                                   onClearFilters,
                                   hasActiveFilters
                               }) {
    return (
        <section className="w-full bg-gray-50 border-b">
            <div className="max-w-7xl mx-auto px-4 py-4">

                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-semibold text-gray-700">
                        Filter by location
                    </h2>

                    {hasActiveFilters && (
                        <button
                            onClick={onClearFilters}
                            className="text-sm text-red-600 hover:underline"
                        >
                            Clear filters
                        </button>
                    )}
                </div>

                <div className="flex flex-wrap gap-2">
                    {locations.map((location) => {
                        const isActive = selectedLocation === location;

                        return (
                            <button
                                key={location}
                                onClick={() =>
                                    onLocationSelect(
                                        isActive ? null : location
                                    )
                                }
                                className={`px-4 py-2 text-sm rounded-full border transition
                  ${
                                    isActive
                                        ? "bg-red-500 text-white border-red-500"
                                        : "bg-white hover:border-red-500 hover:text-red-600"
                                }`}
                            >
                                {location}
                            </button>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
