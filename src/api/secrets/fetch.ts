import axios from "axios";

export const FetchAll = async () => {
    try {
        const response = await axios.get("/api/secrets/fetch");
        return response.data;
    } catch (error) {
        return null;
    }
};
