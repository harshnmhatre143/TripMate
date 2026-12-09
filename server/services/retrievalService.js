
const fs = require("fs");
const path = require("path");

// Load venue data for a destination
const getDestinationVenues = (destination) => {
    if (typeof destination !== "string" || !destination.trim()) {
        throw new Error("Please provide a valid destination.");
    }

    const fileName = destination.trim().toLowerCase();

    // Prevent invalid filenames
    if (!/^[a-z0-9-]+$/.test(fileName)) {
        throw new Error("Invalid destination name.");
    }

    const filePath = path.join(
        __dirname,
        "../data/destinations",
        `${fileName}.json`
    );

    if (!fs.existsSync(filePath)) {
        return [];
    }

    const data = JSON.parse(
        fs.readFileSync(filePath, "utf-8")
    );

    return data.venues || [];
};


// Check whether a venue is a cafe
const isCafe = (venue) => {
    const text = `${venue.name} ${venue.description || ""}`.toLowerCase();

    return (
        venue.category?.toLowerCase() === "cafe" ||
        /\bcafe\b|\bcoffee shop\b/.test(text)
    );
};


// Check whether a venue is a restaurant
const isRestaurant = (venue) => {
    return (
        venue.category?.toLowerCase() === "restaurant" &&
        !isCafe(venue)
    );
};


// Check whether a venue is a historical place
const isHistorical = (venue) => {
    const text = `${venue.name} ${venue.description || ""}`.toLowerCase();

    const historicalTerms = [
        "fort",
        "palace",
        "museum",
        "heritage",
        "historical",
        "history",
        "monument"
    ];

    return (
        venue.category?.toLowerCase() === "attraction" &&
        historicalTerms.some(term => text.includes(term))
    );
};


// Find relevant venues using question intent
const retrieveRelevantVenues = (destination, question, limit = 5) => {
    const venues = getDestinationVenues(destination);

    if (typeof question !== "string" || !question.trim()) {
        return [];
    }

    const query = question.toLowerCase();

    // 1. Dietary searches: match actual dietary tags only
    if (/\bvegan\b/.test(query)) {
        return venues
            .filter(venue =>
                (venue.dietaryTags || []).includes("vegan")
            )
            .slice(0, limit);
    }

    if (/\bvegetarian\b|\bveg\b/.test(query)) {
        return venues
            .filter(venue =>
                (venue.dietaryTags || []).includes("vegetarian")
            )
            .slice(0, limit);
    }

    // 2. Cafe searches
    if (/\bcafe\b|\bcafes\b|\bcoffee\b/.test(query)) {
        return venues
            .filter(isCafe)
            .slice(0, limit);
    }

    // 3. Restaurant searches
    if (/\brestaurant\b|\brestaurants\b|\beatery\b|\bdining\b/.test(query)) {
        return venues
            .filter(isRestaurant)
            .slice(0, limit);
    }

    // 4. Historical place searches
    if (/\bhistorical\b|\bhistory\b|\bhistoric\b/.test(query)) {
        return venues
            .filter(isHistorical)
            .slice(0, limit);
    }

    // 5. General places to visit
    if (
        /\bplaces?\b|\battractions?\b|\bvisit\b|\btourist\b|\bsightseeing\b/.test(query)
    ) {
        return venues
            .filter(venue =>
                venue.category?.toLowerCase() === "attraction"
            )
            .slice(0, limit);
    }

    // 6. Nature-related searches
    if (/\bnature\b|\bmountain\b|\bbeach\b|\blake\b|\bwaterfall\b/.test(query)) {
        const natureTerms = [
            "nature", "mountain", "beach", "lake",
            "waterfall", "valley", "garden", "forest"
        ];

        return venues
            .filter(venue => {
                const text = `${venue.name} ${venue.description || ""}`.toLowerCase();

                return (
                    venue.category?.toLowerCase() === "attraction" &&
                    natureTerms.some(term => text.includes(term))
                );
            })
            .slice(0, limit);
    }

    // 7. Fallback keyword search
    const keywords = query
        .replace(/[^\w\s-]/g, " ")
        .split(/\s+/)
        .filter(word =>
            word.length > 2 &&
            ![
                "the", "are", "and", "for", "with",
                "under", "from", "what", "where",
                "suggest", "recommend", "please",
                "find", "show", "give", "some",
                "best", "good", "can", "you"
            ].includes(word)
        );

    const results = venues.map(venue => {
        const searchableText = [
            venue.name,
            venue.category,
            venue.description
        ]
            .join(" ")
            .toLowerCase();

        let score = 0;

        keywords.forEach(keyword => {
            if (searchableText.includes(keyword)) {
                score += 1;
            }
        });

        return {
            ...venue,
            relevanceScore: score
        };
    });

    return results
        .filter(venue => venue.relevanceScore > 0)
        .sort((a, b) => b.relevanceScore - a.relevanceScore)
        .slice(0, limit);
};


module.exports = {
    getDestinationVenues,
    retrieveRelevantVenues
};
