"use client";
import { ColumnDef } from "@tanstack/react-table";
import { Secret } from "./components/schemas";
import TableWithPagination from "./components/TableWithPagination";
import InputForm from "./components/InputForm";
import React from "react";
import { DeleteOne } from "./api/DeleteOne";
import { FetchAll } from "./api/FetchAll";
import { InsertNew } from "./api/InsertNew";
import { UpdateOne } from "./api/UpdateOne";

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
        accessorKey: "secret"
    }
];

const data: Secret[] = [
    {
        id: 1,
        issuer: "A",
        user: "example@example.com",
        secret: "DSJKDFKSDFKDL"
    },
    {
        id: 2,
        issuer: "B",
        user: "example@example.com",
        secret: "DSJKDFKSDFKDL"
    },
    {
        id: 3,
        issuer: "C",
        user: "example@example.com",
        secret: "DSJKDFKSDFKDL"
    }
];

function submitAdd(v: Secret | undefined) {
    if (v === undefined) return;
    InsertNew(v.issuer, v.user, v.secret);
}

function submitUpdate(v: Secret | undefined) {
    if (v === undefined) return;
    UpdateOne(v.id, v.issuer, v.user, v.secret);
}

function submitDelete(v: Secret | undefined) {
    if (v === undefined) return;
    DeleteOne(v.id);
}

export default function App() {
    const [selectedRow, setSelectedRow] = React.useState<number | undefined>(
        undefined
    );
    const [selectedSecret, setSelectedSecret] = React.useState<Secret>({
        id: 0,
        issuer: "",
        user: "",
        secret: ""
    });

    React.useEffect(() => {
        FetchAll().then((data) => {
            console.log("Data fetched:", data);
        });
    }, []);

    const handleSecret = (v: number | undefined) => {
        if (v === undefined) {
            setSelectedRow(undefined);
            setSelectedSecret({
                id: 0,
                issuer: "",
                user: "",
                secret: ""
            });
        } else {
            setSelectedRow(v);
            setSelectedSecret(data[v - 1]);
        }
    };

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
            <InputForm
                selectedSecret={selectedSecret}
                submitAdd={submitAdd}
                submitDelete={submitDelete}
                submitUpdate={submitUpdate}
            />
        </>
    );
}
