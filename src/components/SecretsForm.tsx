import React from "react";
import { Secret, initialSecret } from "./schemas";
import FLInput from "./FLInput";
import "./SecretsForm.css";

export default function SecretsForm({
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
        selectedSecret || initialSecret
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
        else setSecret(initialSecret);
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
                <FLInput
                    id="issuer"
                    type="text"
                    name="issuer"
                    label="Issuer"
                    value={secret?.issuer}
                    onChange={handleInputChange}
                    required={true}
                />
                <FLInput
                    id="user"
                    type="text"
                    name="user"
                    label="Username"
                    value={secret?.user}
                    onChange={handleInputChange}
                    required={true}
                />

                <FLInput
                    id="secret"
                    type="text"
                    name="secret"
                    label="Secret"
                    value={secret?.secret}
                    onChange={handleInputChange}
                    required={true}
                />

                <FLInput
                    id="interval"
                    type="number"
                    name="interval"
                    label="Interval"
                    value={secret?.interval}
                    onChange={handleInputChange}
                    required={true}
                />
                <FLInput
                    id="digits"
                    type="number"
                    name="digits"
                    label="Digits"
                    value={secret?.digits}
                    onChange={handleInputChange}
                    required={true}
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
