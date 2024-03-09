import {
    Secret,
    columns,
    initialSecret,
    APIResponseType,
    initialAlert
} from "./schemas";
import TableWithPagination from "./TableWithPagination";
import SecretsForm from "./SecretsForm";
import React from "react";
import { DeleteOne } from "../api/secrets/delete";
import { FetchAll } from "../api/secrets/fetch";
import { InsertNew } from "../api/secrets/insert";
import { UpdateOne } from "../api/secrets/update";
import Alert from "./Alert";

export default function Secrets() {
    const [selectedRow, setSelectedRow] = React.useState<number | undefined>(
        undefined
    );
    const [selectedSecret, setSelectedSecret] = React.useState<
        Secret | undefined
    >(initialSecret);

    const [data, setData] = React.useState<Secret[]>([]);
    const [alert, setAlert] = React.useState<APIResponseType>(initialAlert);
    const [showAlert, setShowAlert] = React.useState<boolean>(false);

    function updateData() {
        FetchAll().then((data) => {
            if (data === null) return;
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

    function handleAlert(v: APIResponseType) {
        setAlert(v);
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
    }

    function submitAdd(v: Secret | undefined) {
        if (v === undefined) return;
        InsertNew(v.issuer, v.user, v.secret, v.interval, v.digits)
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                handleAlert({
                    status: data.status,
                    message: data.message
                });
            })
            .catch(() => {
                handleAlert({
                    status: "error",
                    message: "Error inserting data!"
                });
            })
            .finally(() => {
                setSelectedRow(undefined);
                setSelectedSecret(undefined);
                updateData();
            });
    }

    function submitUpdate(v: Secret | undefined) {
        if (v === undefined) return;
        UpdateOne(v.id, v.issuer, v.user, v.secret, v.interval, v.digits)
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                handleAlert({
                    status: data.status,
                    message: data.message
                });
            })
            .catch(() => {
                handleAlert({
                    status: "error",
                    message: "Error updating data!"
                });
            })
            .finally(() => {
                setSelectedRow(undefined);
                setSelectedSecret(undefined);
                updateData();
            });
    }

    function submitDelete(v: Secret | undefined) {
        if (v === undefined) return;
        DeleteOne(v.id)
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                handleAlert({
                    status: data.status,
                    message: data.message
                });
            })
            .catch(() => {
                handleAlert({
                    status: "error",
                    message: "Error deleting data!"
                });
            })
            .finally(() => {
                setSelectedRow(undefined);
                setSelectedSecret(undefined);
                updateData();
            });
    }

    return (
        <>
            <TableWithPagination
                data={data}
                columns={columns}
                selectedRow={selectedRow}
                setSelectedRow={handleSecret}
            />
            <div style={{ height: ".5rem" }} />
            <SecretsForm
                selectedSecret={selectedSecret}
                submitAdd={submitAdd}
                submitDelete={submitDelete}
                submitUpdate={submitUpdate}
            />
            <Alert show={showAlert} setShow={setShowAlert} alert={alert} />
        </>
    );
}
