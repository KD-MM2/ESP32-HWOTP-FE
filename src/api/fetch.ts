import axios from "axios";

export const FetchAll = async () => {
    try {
        const response = await axios.get("/api/fetch");
        return JSON.parse(response.data);
    } catch (error) {
        console.error(error);
        return null;
    }
};
