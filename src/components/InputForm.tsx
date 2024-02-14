import React from "react";
import { Secret } from "./schemas";
import "./InputForm.css";

function InputForm({
    selectedSecret,
    submitAdd,
    submitUpdate,
    submitDelete
}: {
    selectedSecret: Secret | undefined;
    submitAdd: (v: Secret | undefined) => void;
    submitUpdate: (v: Secret | undefined) => void;
    submitDelete: (v: Secret | undefined) => void;
}) {
    const [secret, setSecret] = React.useState<Secret | undefined>(
        selectedSecret || {
            id: 0,
            issuer: "",
            user: "",
            secret: "",
            interval: 30,
            digits: 6
        }
    );
    const [inputError, setInputError] = React.useState<boolean>(true);
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = event.target;

        setSecret((prevSecret) => {
            if (prevSecret) {
                return {
                    ...prevSecret,
                    [id]: value
                };
            }
            return undefined;
        });
    };

    React.useEffect(() => {
        if (selectedSecret != undefined) setSecret(selectedSecret);
        else
            setSecret({
                id: 0,
                issuer: "",
                user: "",
                secret: "",
                interval: 30,
                digits: 6
            });
    }, [selectedSecret]);

    React.useEffect(() => {
        if (
            secret?.issuer &&
            secret?.issuer.length > 0 &&
            secret?.user &&
            secret?.user.length > 0 &&
            secret?.secret &&
            secret?.secret.length > 0
        ) {
            setInputError(false);
        } else {
            setInputError(true);
        }
    }, [secret]);

    return (
        <div className="form-container">
            <form className="input-form">
                <input
                    id="issuer"
                    className="form-field"
                    type="text"
                    placeholder="Issuer"
                    name="issuer"
                    value={secret?.issuer}
                    onChange={handleInputChange}
                    required
                />
                <input
                    id="user"
                    className="form-field"
                    type="text"
                    placeholder="Username"
                    name="user"
                    value={secret?.user}
                    onChange={handleInputChange}
                    required
                />
                <input
                    id="secret"
                    className="form-field"
                    type="text"
                    placeholder="Secret"
                    name="secret"
                    value={secret?.secret}
                    onChange={handleInputChange}
                    required
                />
                <input
                    id="interval"
                    className="form-field"
                    type="number"
                    placeholder="Interval"
                    name="interval"
                    value={secret?.interval}
                    onChange={handleInputChange}
                    required
                />
                <input
                    id="digits"
                    className="form-field"
                    type="number"
                    placeholder="Digits"
                    name="digits"
                    value={secret?.digits}
                    onChange={handleInputChange}
                    required
                />
                <div className="flex items-center gap-2">
                    <button
                        id="add"
                        className="border rounded p-1 btn"
                        disabled={secret?.id !== 0 || inputError}
                        onClick={(event: any) => {
                            event.preventDefault();
                            submitAdd(secret);
                        }}
                    >
                        Add
                    </button>

                    <button
                        id="update"
                        className="border rounded p-1 btn"
                        disabled={secret?.id === 0 || inputError}
                        onClick={(event: any) => {
                            event.preventDefault();
                            submitUpdate(secret);
                        }}
                    >
                        Update
                    </button>
                    <button
                        id="delete"
                        className="border rounded p-1 btn"
                        disabled={secret?.id === 0 || inputError}
                        onClick={(event: any) => {
                            event.preventDefault();
                            submitDelete(secret);
                        }}
                    >
                        Delete
                    </button>
                </div>
            </form>
        </div>
    );
}

export default InputForm;
