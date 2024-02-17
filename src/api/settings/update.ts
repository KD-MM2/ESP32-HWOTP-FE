import axios from "axios";
import { ConfigArrray } from "../../components/schemas";

export const Update = async (data: ConfigArrray) => {
    try {
        const response = await axios.post("/api/configs/update", data);
        return response.data;
    } catch (error) {
        return null;
    }
};
