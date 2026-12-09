
const destinationImages = {
    goa: "/images/goa.png",
    manali: "/images/manali.png",
    bali: "/images/bali.png",
    switzerland: "/images/switzerland.png",
    jaipur: "/images/jaipur.png",
};

export const getDestinationImage = (destination) => {
    if (!destination) {
        return "/images/goa.png";
    }

    const key = destination.trim().toLowerCase();

    return destinationImages[key] || "/images/goa.png";
};
