import axios from "axios";

export const UpdateOne = async (key: string, value: string) => {
    try {
        const response = await axios.post("/api/settings/update", {
            key,
            value
        });
        return response.data;
    } catch (error) {
        return null;
    }
};
