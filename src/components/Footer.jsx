export default function Footer() {
    return (
        <footer className="w-full bg-gray-900 text-gray-300 mt-auto">
            <div className="max-w-7xl mx-auto px-4 py-8">

                <div className="flex flex-col md:flex-row justify-between gap-6">

                    {/* Left */}
                    <div>
                        <h4 className="text-lg font-semibold text-white">
                            Nexus
                        </h4>
                        <p className="text-sm mt-2 max-w-sm">
                            One place to find weekly offers from Nepalese groceries and
                            restaurants across Sydney.
                        </p>
                    </div>

                    {/* Right */}
                    <div className="flex flex-col gap-2 text-sm">
                        <a href="#" className="hover:text-white">
                            About Us
                        </a>
                        <a href="#" className="hover:text-white">
                            Terms & Conditions
                        </a>
                        <a href="#" className="hover:text-white">
                            Privacy Policy
                        </a>
                    </div>

                </div>

                <div className="border-t border-gray-700 mt-8 pt-4 text-sm text-center">
                    © {new Date().getFullYear()} Nexus. All rights reserved.
                </div>

            </div>
        </footer>
    );
}
