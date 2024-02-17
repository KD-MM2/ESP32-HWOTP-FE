import axios from "axios";

export const FetchAll = async () => {
    try {
        const response = await axios.get("/api/configs/fetch");
        return response.data;
    } catch (error) {
        return null;
    }
};
