(async () => {
    const token = prompt("Discord Token:");
    if (!token) return console.log("Không có token.");

    console.log(`
========================
1 = Bravery
2 = Brilliance
3 = Balance
========================
    `);

    const choice = prompt("Chọn HypeSquad (1/2/3):");

    if (!["1", "2", "3"].includes(choice)) {
        return console.log("Lựa chọn không hợp lệ.");
    }

    async function changeHypeSquad(token, hypesquadType) {
        try {
            const response = await fetch("https://discord.com/api/v10/hypesquad/online", {
                method: "POST",
                headers: {
                    "Authorization": token,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    house_id: Number(hypesquadType)
                })
            });

            if (response.status === 204) {
                console.log("✅ Hypesquad successfully changed!");
                return true;
            }

            console.log("❌ Error when changing Hypesquad.");
            return false;

        } catch (error) {
            console.error("Request failed:", error);
            return false;
        }
    }

    await changeHypeSquad(token, choice);
})();