import axios from "axios";

export const FetchAll = async () => {
    try {
        const response = await axios.get("/api/settings/fetch");
        return response.data;
    } catch (error) {
        return null;
    }
};
