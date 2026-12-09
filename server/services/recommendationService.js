
const fs = require("fs");
const path = require("path");

// 1. LOAD DESTINATION DATA

const getDestinationData = (destination) => {
    // Validate destination inside the function
    if (typeof destination !== "string" || !destination.trim()) {
        throw new Error("Please provide a valid destination.");
    }

    const fileName = `${destination.trim().toLowerCase()}.json`;

    const filePath = path.join(
        __dirname,
        "../data/destinations",
        fileName
    );

    if (!fs.existsSync(filePath)) {
        throw new Error(`Destination data not found: ${destination}`);
    }

    const fileData = fs.readFileSync(filePath, "utf-8");

    return JSON.parse(fileData);
};

// 2. FILTER VENUES BY BUDGET

const filterByBudget = (venues, budget) => {
    return venues.filter(
        (venue) => venue.pricePerPerson <= budget
    );
};

// 3. FILTER VENUES BY DIETARY PREFERENCES

const filterByDietaryPreferences = (venues, preferences) => {
    if (!preferences || preferences.length === 0) {
        return venues;
    }

    return venues.filter((venue) =>
        preferences.every((preference) =>
            venue.dietaryTags.includes(preference)
        )
    );
};

// 4. FILTER VENUES BY OPERATING HOURS

const filterByOperatingHours = (
    venues,
    requestedStartTime,
    requestedEndTime,
    bufferMinutes = 30
) => {
    const convertToMinutes = (time) => {
        const [hours, minutes] = time.split(":").map(Number);
        return hours * 60 + minutes;
    };

    const requestedStart =
        convertToMinutes(requestedStartTime) - bufferMinutes;

    const requestedEnd =
        convertToMinutes(requestedEndTime) + bufferMinutes;

    return venues.filter((venue) => {
        const openingTime = convertToMinutes(venue.openingTime);
        const closingTime = convertToMinutes(venue.closingTime);

        return (
            openingTime <= requestedStart &&
            closingTime >= requestedEnd
        );
    });
};

// 5. CALCULATE DISTANCE

const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const toRadians = (degrees) => (degrees * Math.PI) / 180;

    const earthRadius = 6371;

    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return earthRadius * c;
};

// 6. FILTER VENUES BY PROXIMITY

const filterByProximity = (
    venues,
    referenceLatitude,
    referenceLongitude,
    radiusKm = 2
) => {
    return venues.filter((venue) => {
        const distance = calculateDistance(
            referenceLatitude,
            referenceLongitude,
            venue.latitude,
            venue.longitude
        );

        return distance <= radiusKm;
    });
};

// 7. GET RECOMMENDATIONS

const getRecommendations = ({
    destination,
    budget,
    dietaryPreferences = [],
    startTime,
    endTime,
    referenceLatitude,
    referenceLongitude,
    radiusKm = 2,
    bufferMinutes = 30,
}) => {
    const data = getDestinationData(destination);

    let venues = data.venues;

    venues = filterByBudget(venues, budget);

    venues = filterByDietaryPreferences(
        venues,
        dietaryPreferences
    );

    venues = filterByOperatingHours(
        venues,
        startTime,
        endTime,
        bufferMinutes
    );

    if (
        referenceLatitude !== undefined &&
        referenceLongitude !== undefined
    ) {
        venues = filterByProximity(
            venues,
            referenceLatitude,
            referenceLongitude,
            radiusKm
        );
    }

    return venues;
};

// 8. EXPORT FUNCTIONS

module.exports = {
    getDestinationData,
    filterByBudget,
    filterByDietaryPreferences,
    filterByOperatingHours,
    calculateDistance,
    filterByProximity,
    getRecommendations,
};
