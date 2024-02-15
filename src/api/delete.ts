import axios from "axios";

export const DeleteOne = async (id: number) => {
    try {
        const response = await axios.post("/api/delete", {
            id
        });
        console.log("DeleteOne response:", response, typeof response.data);
        return JSON.parse(response.data);
    } catch (error) {
        return null;
    }
};
