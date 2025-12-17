import {getWeekLabel, isOfferVisible} from "../utils/dateUtils";

export default function OffersGrid({offers}) {

    const visibleOffers = offers.filter((offer) =>
        isOfferVisible(offer.validTo)
    );

    const tagColors = {
        "Hot Deal": "bg-yellow-400",
        "Limited Time!": "bg-pink-400",
        "Other": "bg-green-400"
    };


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
                                className="relative border-1 border-gray-300 rounded-xl p-6 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-400"
                            >
                                {item.tag && (
                                    <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold
                                        ${tagColors[item.tag] || "bg-gray-400"} text-white animate-pulse shadow-lg`}>{item.tag}
                                    </div>
                                )}

                                {/* Name */}
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {item.name}
                                </h3>

                                {/* Type and location */}
                                <p className="text-sm text-gray-500 mt-1">
                                    {item.type} • {item.location}
                                </p>

                                {/* Offer */}
                                <ul className="mt-4 text-green-600 font-medium list-disc list-inside">
                                    {Array.isArray(item.offer)
                                        ? item.offer.map((o, idx) => <li key={idx}>{o}</li>)
                                        : <li>{item.offer}</li>
                                    }
                                </ul>

                                {/* Week label + date range */}
                                <div className="mt-3 flex items-center gap-2">
                                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{getWeekLabel(item.validFrom)}</span>

                                    <span className="text-xs text-gray-400">{item.validFrom} → {item.validTo}</span>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            </div>
        </main>
    );
}
