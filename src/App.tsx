import { Secret, columns, initialSecret } from "./components/schemas";
import TableWithPagination from "./components/TableWithPagination";
import InputForm from "./components/InputForm";
import React from "react";
import { DeleteOne } from "./api/delete";
import { FetchAll } from "./api/fetch";
import { InsertNew } from "./api/insert";
import { UpdateOne } from "./api/update";
import "./App.css";
import Alert from "./components/Alert";

export default function App() {
    const [selectedRow, setSelectedRow] = React.useState<number | undefined>(
        undefined
    );
    const [selectedSecret, setSelectedSecret] =
        React.useState<Secret>(initialSecret);

    const [data, setData] = React.useState<Secret[]>([]);
    const [showAlert, setShowAlert] = React.useState<boolean>(false);

    function updateData() {
        FetchAll().then((data) => {
            console.log("Data fetched:", data);

            setData(
                data.map((v: Secret) => ({
                    ...v,
                    secret_sub: v.secret.substring(0, 5) + "*".repeat(5)
                }))
            );
        });
    }

    React.useEffect(() => {
        updateData();
    }, []);

    const handleSecret = (v: number | undefined) => {
        if (v === undefined) {
            setSelectedRow(undefined);
            setSelectedSecret(initialSecret);
        } else {
            setSelectedRow(v);
            setSelectedSecret(data[v - 1 < 0 ? 0 : v - 1]);
        }
    };

    function submitAdd(v: Secret | undefined) {
        if (v === undefined) return;
        InsertNew(v.issuer, v.user, v.secret, v.interval, v.digits)
            .then((data) => {
                if (data === null || data.status === "error") return;
                console.log("Data inserted:", data);
                updateData();
            })
            .catch((error) => console.error("Error inserting data:", error));
    }

    function submitUpdate(v: Secret | undefined) {
        if (v === undefined) return;
        UpdateOne(v.id, v.issuer, v.user, v.secret, v.interval, v.digits)
            .then((data) => {
                if (data === null || data.status === "error") return;
                console.log("Data updated:", data);
                updateData();
            })
            .catch((error) => console.error("Error updating data:", error));
    }

    function submitDelete(v: Secret | undefined) {
        if (v === undefined) return;
        DeleteOne(v.id)
            .then((data) => {
                if (data === null || data.status === "error") return;
                console.log("Data deleted:", data);
                updateData();
            })
            .catch((error) => console.error("Error deleting data:", error));
    }

    return (
        <div style={{ userSelect: "none" }}>
            <h1>ESP32 Hardware OTP</h1>
            <TableWithPagination
                data={data}
                columns={columns}
                selectedRow={selectedRow}
                setSelectedRow={handleSecret}
            />

            <div style={{ height: ".5rem" }} />

            <button onClick={() => setShowAlert(true)}>SHOW ALERT</button>
            <InputForm
                selectedSecret={selectedSecret}
                submitAdd={submitAdd}
                submitDelete={submitDelete}
                submitUpdate={submitUpdate}
            />
            <Alert
                show={showAlert}
                setShow={setShowAlert}
                variant="info"
                message="TEST ALERT MESSAGE"
            />
        </div>
    );
}
