export default function Header({ selectedType, onTypeSelect }) {
    const buttonClass = (type) =>
        `transition ${
            selectedType === type
                ? "text-red-400 font-semibold"
                : "text-white hover:text-red-400"
        }`;

    return (
        <header className="w-full bg-blue-950 border-b">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

                {/* Logo (reset type filter) */}
                <div
                    className="text-xl font-bold text-white cursor-pointer"
                    onClick={() => onTypeSelect(null)}
                >
                    Nexus
                </div>

                {/* Navigation */}
                <nav className="flex gap-6">
                    <button
                        onClick={() => onTypeSelect("Grocery")}
                        className={buttonClass("Grocery")}
                    >
                        Grocery
                    </button>

                    <button
                        onClick={() => onTypeSelect("Restaurant")}
                        className={buttonClass("Restaurant")}
                    >
                        Restaurants
                    </button>

                    <button
                        onClick={() => onTypeSelect("Automobiles")}
                        className={buttonClass("Automobiles")}
                    >
                        Automobiles
                    </button>

                    <button
                        onClick={() => onTypeSelect("Other")}
                        className={buttonClass("Other")}
                    >
                        Other
                    </button>
                </nav>

            </div>
        </header>
    );
}
