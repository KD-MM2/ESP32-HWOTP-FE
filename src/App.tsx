import { ColumnDef } from "@tanstack/react-table";
import { Secret } from "./components/schemas";
import TableWithPagination from "./components/TableWithPagination";
import InputForm from "./components/InputForm";
import React from "react";
import { DeleteOne } from "./api/delete";
import { FetchAll } from "./api/fetch";
import { InsertNew } from "./api/insert";
import { UpdateOne } from "./api/update";

const columns: ColumnDef<Secret>[] = [
    {
        header: "Index",
        accessorKey: "id"
    },
    {
        header: "Name",
        accessorKey: "issuer"
    },
    {
        header: "Username",
        accessorKey: "user"
    },
    {
        header: "Seed",
        accessorKey: "secret_sub"
    },
    {
        header: "Interval",
        accessorKey: "interval"
    },
    {
        header: "Digits",
        accessorKey: "digits"
    }
];

export default function App() {
    const [selectedRow, setSelectedRow] = React.useState<number | undefined>(
        undefined
    );
    const [selectedSecret, setSelectedSecret] = React.useState<Secret>({
        id: 0,
        issuer: "",
        user: "",
        secret: "",
        interval: 30,
        digits: 6
    });

    const [data, setData] = React.useState<Secret[]>([]);
    const [error, setError] = React.useState<string>("");

    React.useEffect(() => {
        FetchAll().then((data) => {
            console.log("Data fetched:", data);

            setData(
                data.map((v: Secret) => ({
                    ...v,
                    secret_sub: v.secret.substring(0, 5) + "*".repeat(5)
                }))
            );
        });
    }, []);

    const handleSecret = (v: number | undefined) => {
        if (v === undefined) {
            setSelectedRow(undefined);
            setSelectedSecret({
                id: 0,
                issuer: "",
                user: "",
                secret: "",
                interval: 30,
                digits: 6
            });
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
                setData([
                    ...data.map((v: Secret) => ({
                        ...v,
                        secret_sub: v.secret.substring(0, 5) + "*".repeat(5)
                    }))
                ]);
            })
            .catch((error) => console.error("Error inserting data:", error));
    }

    function submitUpdate(v: Secret | undefined) {
        if (v === undefined) return;
        UpdateOne(v.id, v.issuer, v.user, v.secret, v.interval, v.digits)
            .then((data) => {
                if (data === null || data.status === "error") return;
                console.log("Data updated:", data);
                setData([
                    ...data.map((v: Secret) => ({
                        ...v,
                        secret_sub: v.secret.substring(0, 5) + "*".repeat(5)
                    }))
                ]);
            })
            .catch((error) => console.error("Error updating data:", error));
    }

    function submitDelete(v: Secret | undefined) {
        if (v === undefined) return;
        DeleteOne(v.id)
            .then((data) => {
                if (data === null || data.status === "error") return;
                console.log("Data deleted:", data);
                setData([
                    ...data.map((v: Secret) => ({
                        ...v,
                        secret_sub: v.secret.substring(0, 5) + "*".repeat(5)
                    }))
                ]);
            })
            .catch((error) => console.error("Error deleting data:", error));
    }

    return (
        <>
            <h1>ESP32 Hardware OTP</h1>
            <TableWithPagination
                data={data}
                columns={columns}
                selectedRow={selectedRow}
                setSelectedRow={handleSecret}
            />
            <div style={{ height: ".5rem" }} />
            <label className="label"></label>
            <InputForm
                selectedSecret={selectedSecret}
                submitAdd={submitAdd}
                submitDelete={submitDelete}
                submitUpdate={submitUpdate}
            />
        </>
    );
}
