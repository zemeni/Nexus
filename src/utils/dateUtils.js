/**
 * Business Week Rules (Month-based)
 *
 * Week 1 : 1st (Mon) → 6th (Sat)
 * Week 2 : 7th (Sun) → 13th (Sat)
 * Week 3 : 14th (Sun) → 20th (Sat)
 * Week 4 : 21st (Sun) → 27th (Sat)
 * Week 5 : 28th → end of month
 */

/**
 * Normalize date to local midnight to avoid timezone bugs
 */
function normalize(date) {
    return new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );
}

/**
 * Returns business week number (1–5) for a given date string
 */
export function getBusinessWeekOfMonth(dateStr) {
    const date = normalize(new Date(dateStr));
    const day = date.getDate();

    // Week 1: 1 → 6
    if (day <= 6) return 1;

    // Weeks 2+
    return Math.floor((day - 7) / 7) + 2;
}

/**
 * Returns readable week label relative to today
 */
export function getWeekLabel(validFromStr) {
    const today = normalize(new Date());
    const validFrom = normalize(new Date(validFromStr));

    // Different month/year → absolute week label
    if (
        today.getMonth() !== validFrom.getMonth() ||
        today.getFullYear() !== validFrom.getFullYear()
    ) {
        const week = getBusinessWeekOfMonth(validFromStr);
        return `${week}th week`;
    }

    const currentWeek = getBusinessWeekOfMonth(today);
    const offerWeek = getBusinessWeekOfMonth(validFromStr);
    const diff = offerWeek - currentWeek;

    if (diff === 0) return "This week";
    if (diff === 1) return "Next week";
    if (diff === 2) return "3rd week";
    if (diff === 3) return "4th week";
    if (diff === 4) return "5th week";

    return `${offerWeek}th week`;
}

/**
 * Determines if an offer should be visible
 * Rule: show all PRESENT + FUTURE offers
 */
export function isOfferVisible(validToStr) {
    const today = normalize(new Date());
    const validTo = normalize(new Date(validToStr));

    return validTo >= today;
}
