import {getWeekLabel, isOfferVisible} from "../utils/dateUtils";

export default function OffersGrid({offers}) {

    const visibleOffers = offers.filter((offer) =>
        isOfferVisible(offer.validTo)
    );

    return (
        <main className="w-full bg-white flex-1">
            <div className="max-w-7xl mx-auto px-4 py-8">

                {visibleOffers.length === 0 ? (
                    <p className="text-gray-500 text-center">
                        No active or upcoming offers.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {visibleOffers.map((item) => (
                            <div
                                key={item.id}
                                className="border rounded-lg p-5 bg-white hover:shadow-md transition"
                            >
                                {/* Name */}
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {item.name}
                                </h3>

                                {/* Type and location */}
                                <p className="text-sm text-gray-500 mt-1">
                                    {item.type} • {item.location}
                                </p>

                                {/* Offer */}
                                <p className="mt-4 text-red-600 font-medium">
                                    {item.offer}
                                </p>

                                {/* Week label + date range */}
                                <div className="mt-3 flex items-center gap-2">
  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
    {getWeekLabel(item.validFrom)}
  </span>

                                    <span className="text-xs text-gray-400">
    {item.validFrom} → {item.validTo}
  </span>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            </div>
        </main>
    );
}
