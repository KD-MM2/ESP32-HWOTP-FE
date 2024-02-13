import axios from "axios";

export const InsertNew = async (
    issuer: string,
    user: string,
    secret: string
) => {
    try {
        const response = await axios.post("/api/insert", {
            issuer,
            user,
            secret
        });

        console.log("Data inserted successfully:", response.data);
    } catch (error) {
        console.error("Error inserting data:", error);
    }
};
