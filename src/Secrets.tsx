import {
    Secret,
    columns,
    initialSecret,
    AlertType
} from "./components/schemas";
import TableWithPagination from "./components/TableWithPagination";
import InputForm from "./components/InputForm";
import React from "react";
import { DeleteOne } from "./api/delete";
import { FetchAll } from "./api/fetch";
import { InsertNew } from "./api/insert";
import { UpdateOne } from "./api/update";
import Alert from "./components/Alert";

export default function Secrets() {
    const [selectedRow, setSelectedRow] = React.useState<number | undefined>(
        undefined
    );
    const [selectedSecret, setSelectedSecret] =
        React.useState<Secret>(initialSecret);

    const [data, setData] = React.useState<Secret[]>([]);
    const [alert, setAlert] = React.useState<AlertType>({
        variant: "success",
        message: "Success!"
    });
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

    function handleAlert(v: AlertType) {
        setAlert(v);
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 10000);
    }

    function submitAdd(v: Secret | undefined) {
        if (v === undefined) return;
        InsertNew(v.issuer, v.user, v.secret, v.interval, v.digits)
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                console.log("Data inserted:", data);
                updateData();
                handleAlert({
                    variant: "success",
                    message: "Data inserted successfully!"
                });
            })
            .catch((error) => {
                console.error("Error inserting data:", error);
                handleAlert({
                    variant: "error",
                    message: "Error inserting data!"
                });
            });
    }

    function submitUpdate(v: Secret | undefined) {
        if (v === undefined) return;
        UpdateOne(v.id, v.issuer, v.user, v.secret, v.interval, v.digits)
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                console.log("Data updated:", data);
                updateData();
                handleAlert({
                    variant: "success",
                    message: "Data updated successfully!"
                });
            })
            .catch((error) => {
                console.error("Error updating data:", error);
                handleAlert({
                    variant: "error",
                    message: "Error updating data!"
                });
            });
    }

    function submitDelete(v: Secret | undefined) {
        if (v === undefined) return;
        DeleteOne(v.id)
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();

                console.log("Data deleted:", data);
                updateData();
                handleAlert({
                    variant: "success",
                    message: "Data deleted successfully!"
                });
            })
            .catch((error) => {
                console.error("Error deleting data:", error);
                handleAlert({
                    variant: "error",
                    message: "Error deleting data!"
                });
            });
    }

    return (
        <>
            <div style={{ userSelect: "none" }}>
                <TableWithPagination
                    data={data}
                    columns={columns}
                    selectedRow={selectedRow}
                    setSelectedRow={handleSecret}
                />
                <div style={{ height: ".5rem" }} />
                <InputForm
                    selectedSecret={selectedSecret}
                    submitAdd={submitAdd}
                    submitDelete={submitDelete}
                    submitUpdate={submitUpdate}
                />
                <Alert show={showAlert} setShow={setShowAlert} alert={alert} />
            </div>
        </>
    );
}
