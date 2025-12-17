import { useEffect, useState } from "react";
import Header from "./components/Header";
import Filter from "./components/Filter";
import OffersGrid from "./components/OffersGrid";
import Footer from "./components/Footer";
import offers from "./data/offers";

function App() {
    const params = new URLSearchParams(window.location.search);

    const [selectedType, setSelectedType] = useState(
        params.get("type")
    );
    const [selectedLocation, setSelectedLocation] = useState(
        params.get("location")
    );

    /* ---------------------------
       Sync state → URL
    ---------------------------- */
    useEffect(() => {
        const query = new URLSearchParams();

        if (selectedType) query.set("type", selectedType);
        if (selectedLocation) query.set("location", selectedLocation);

        const newUrl = `${window.location.pathname}?${query.toString()}`;
        window.history.replaceState(null, "", newUrl);
    }, [selectedType, selectedLocation]);

    /* ---------------------------
       Reset rules
    ---------------------------- */
    const handleTypeSelect = (type) => {
        setSelectedType(type);
        setSelectedLocation(null);
    };

    const clearFilters = () => {
        setSelectedType(null);
        setSelectedLocation(null);
    };

    /* ---------------------------
       Weekly expiry logic
    ---------------------------- */
    const today = new Date();

    const filteredOffers = offers.filter((offer) => {
        const typeMatch =
            !selectedType || offer.type === selectedType;
        console.log("type match ::", typeMatch);
        console.log("selected type::", selectedType);
        console.log("offer type::", offer.type);

        const locationMatch =
            !selectedLocation || offer.location === selectedLocation;

        const validTo = new Date(offer.validTo);

        // show current + future offers
        const isNotExpired = validTo >= today;

        return typeMatch && locationMatch && isNotExpired;
    });


    return (
        <div className="min-h-screen flex flex-col">
            <Header
                selectedType={selectedType}
                onTypeSelect={handleTypeSelect}
            />

            <Filter
                selectedLocation={selectedLocation}
                onLocationSelect={setSelectedLocation}
                onClearFilters={clearFilters}
                hasActiveFilters={!!selectedType || !!selectedLocation}
            />

            <OffersGrid offers={filteredOffers} />

            <Footer />
        </div>
    );
}

export default App;
