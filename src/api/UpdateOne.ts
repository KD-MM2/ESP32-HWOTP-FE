import axios from "axios";

export const UpdateOne = async (
    id: number,
    issuer: string,
    user: string,
    secret: string
) => {
    try {
        const response = await axios.put("http://127.0.0.1:8000/api/update", {
            id,
            issuer,
            user,
            secret
        });

        console.log("Data updated successfully:", response.data);
    } catch (error) {
        console.error("Error updating data:", error);
    }
};
