
function Footer() {
    return (
        <footer className="mt-12 border-t border-white/10 py-5">
            <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-gray-500 sm:flex-row sm:text-left">

                <p>
                    © 2026 TripMate. All rights reserved.
                </p>

                <p>
                    Developed by{" "}
                    <span className="font-medium text-gray-300">
                        Harsh Mhatre
                    </span>
                </p>

                <p>
                    Feedback:{" "}
                    <a
                        href="mailto:harshnmhatre143@gmail.com"
                        className="text-blue-400 transition hover:text-blue-300"
                    >
                        harshnmhatre143@gmail.com
                    </a>
                </p>

            </div>
        </footer>
    );
}

export default Footer;
