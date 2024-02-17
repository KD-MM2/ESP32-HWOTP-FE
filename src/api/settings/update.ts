import axios from "axios";
import { ConfigArray } from "../../components/schemas";

export const Update = async (data: ConfigArray) => {
    try {
        const response = await axios.post("/api/configs/update", data);
        return response.data;
    } catch (error) {
        return null;
    }
};
