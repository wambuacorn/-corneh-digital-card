
// CORNEH DIGITAL CARD

// 1. LIGHT / DARK THEME
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

        const isLight = document.body.classList.contains("light");

            themeToggle.textContent = isLight ? "🌙" : "☀️";

                localStorage.setItem("corneh-theme", isLight ? "light" : "dark");
                });

                // Restore saved theme
                const savedTheme = localStorage.getItem("corneh-theme");

                if (savedTheme === "light") {
                    document.body.classList.add("light");
                        themeToggle.textContent = "🌙";
                        }


                        // 2. QR CODE GENERATOR
                        const qrContainer = document.getElementById("qrcode");

                        if (typeof QRCode !== "undefined") {
                            new QRCode(qrContainer, {
                                    text: window.location.href,
                                            width: 130,
                                                    height: 130,
                                                            colorDark: "#000000",
                                                                    colorLight: "#ffffff",
                                                                            correctLevel: QRCode.CorrectLevel.H
                                                                                });
                                                                                }


                                                                                // 3. SAVE CONTACT
                                                                                document.getElementById("saveContact").addEventListener("click", () => {

                                                                                    const contact = `BEGIN:VCARD
                                                                                    VERSION:3.0
                                                                                    FN:Cornelius
                                                                                    ORG:CORNEH TECH
                                                                                    TITLE:Founder
                                                                                    EMAIL:cornehtech@gmail.com
                                                                                    URL:${window.location.href}
                                                                                    END:VCARD`;

                                                                                        const blob = new Blob([contact], {
                                                                                                type: "text/vcard;charset=utf-8"
                                                                                                    });

                                                                                                        const link = document.createElement("a");

                                                                                                            link.href = URL.createObjectURL(blob);
                                                                                                                link.download = "Cornelius-CORNEH.vcf";

                                                                                                                    link.click();

                                                                                                                        URL.revokeObjectURL(link.href);
                                                                                                                        });


                                                                                                                        // 4. SHARE DIGITAL CARD
                                                                                                                        document.getElementById("shareCard").addEventListener("click", async () => {

                                                                                                                            const shareData = {
                                                                                                                                    title: "CORNEH DIGITAL CARD",
                                                                                                                                            text: "Connect with CORNEH TECH.",
                                                                                                                                                    url: window.location.href
                                                                                                                                                        };

                                                                                                                                                            try {
                                                                                                                                                                    if (navigator.share) {
                                                                                                                                                                                await navigator.share(shareData);
                                                                                                                                                                                        } else {
                                                                                                                                                                                                    await navigator.clipboard.writeText(window.location.href);
                                                                                                                                                                                                                alert("Card link copied!");
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                            } catch (error) {
                                                                                                                                                                                                                                    console.log("Sharing cancelled or unavailable:", error);
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                        