import React from "react";
import FLInput from "./FLInput";
import "./SettingsForm.css";
import { SettingsObj, initialSettings } from "./schemas";

export default function SecretsForm({
    currentSettings,
    submitUpdate,
    submitReset,
    submitBackup,
    submitRestore
}: {
    currentSettings: SettingsObj | undefined;
    submitUpdate: (v: SettingsObj | undefined) => void;
    submitReset: () => void;
    submitBackup: () => void;
    submitRestore: (v: FormData | undefined) => void;
}) {
    const custom_input = {
        width: "11.25rem",
        fontSize: "inherit"
    };

    const [settings, setSettings] = React.useState<SettingsObj | undefined>(
        initialSettings
    );
    const [inputError, setInputError] = React.useState<boolean>(true);
    const [selectedFile, setSelectedFile] = React.useState<File | undefined>(
        undefined
    );
    const fileInputRef = React.useRef(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedFile(event.target.files ? event.target.files[0] : undefined);
        if (selectedFile != undefined) {
            const formData = new FormData();
            formData.append("file", selectedFile);
            submitRestore(formData);
        }
    };

    React.useEffect(() => {
        console.log(typeof selectedFile);
        if (selectedFile) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target) {
                    const result = event.target.result;
                    if (result) {
                        console.log(result);
                    }
                }
            };
            reader.readAsText(selectedFile);
        }
    }, [selectedFile]);

    const handleUploadButtonClick = () => {
        if (fileInputRef.current) {
            (fileInputRef.current as HTMLInputElement).click();
        }
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const { id, value } = event.target;

        setSettings((prevSettings) => {
            if (prevSettings) {
                return {
                    ...prevSettings,
                    [id]: value
                };
            }
            return undefined;
        });
    };

    React.useEffect(() => {
        if (
            settings?.ap_ssid &&
            settings?.ap_ssid.length > 0 &&
            settings?.ap_password &&
            settings?.ap_password.length > 7 &&
            settings?.sta_ssid &&
            settings?.sta_ssid.length > 0 &&
            settings?.sta_password &&
            settings?.sta_password.length > 7 &&
            settings?.tz &&
            settings?.tz.length > 0 &&
            settings?.ntp &&
            settings?.ntp.length > 0 &&
            settings?.ntp_alt &&
            settings?.ntp_alt.length > 0
        ) {
            setInputError(false);
        } else {
            setInputError(true);
        }
    }, [settings]);

    React.useEffect(() => {
        if (currentSettings != undefined) setSettings(currentSettings);
        else setSettings(initialSettings);
    }, [currentSettings]);

    return (
        <div className="form-container">
            <form className="input-form">
                <div className="wifi-box">
                    <FLInput
                        id="ap_ssid"
                        type="text"
                        name="ap_ssid"
                        label="AP SSID"
                        value={settings?.ap_ssid}
                        style={custom_input}
                        onChange={handleInputChange}
                        required={true}
                    />
                    <FLInput
                        id="ap_password"
                        type="text"
                        name="ap_password"
                        label="AP Password"
                        value={settings?.ap_password}
                        style={custom_input}
                        props={{ minLength: 8 }}
                        onChange={handleInputChange}
                        required={true}
                    />
                </div>
                <div className="wifi-box">
                    <FLInput
                        id="sta_ssid"
                        type="text"
                        name="sta_ssid"
                        label="STA SSID"
                        value={settings?.sta_ssid}
                        style={custom_input}
                        onChange={handleInputChange}
                        required={true}
                    />
                    <FLInput
                        id="sta_password"
                        type="text"
                        name="sta_password"
                        label="STA Password"
                        value={settings?.sta_password}
                        style={custom_input}
                        props={{ minLength: 8 }}
                        onChange={handleInputChange}
                        required={true}
                    />
                </div>
                <FLInput
                    id="tz"
                    type="text"
                    name="tz"
                    label="Timezone"
                    value={settings?.tz}
                    onChange={handleInputChange}
                    required={true}
                />
                <FLInput
                    id="ntp"
                    type="text"
                    name="ntp"
                    label="NTP Server"
                    value={settings?.ntp}
                    onChange={handleInputChange}
                    required={true}
                />
                <FLInput
                    id="alt_ntp"
                    type="text"
                    name="alt_ntp"
                    label="Alt NTP Server"
                    value={settings?.ntp_alt}
                    onChange={handleInputChange}
                    required={true}
                />
                <div className="flex items-center gap-2">
                    <button
                        id="update"
                        className="border rounded p-1 btn"
                        disabled={inputError}
                        onClick={(event: any) => {
                            event.preventDefault();
                            submitUpdate(settings);
                        }}
                    >
                        Update
                    </button>
                    <button
                        id="reset"
                        className="border rounded p-1 btn"
                        disabled={inputError}
                        onClick={(event: any) => {
                            event.preventDefault();
                            submitReset();
                        }}
                    >
                        Reset
                    </button>
                    <div style={{ height: "10px" }} />
                    <button
                        id="backup"
                        className="border rounded p-1 btn"
                        onClick={(event: any) => {
                            event.preventDefault();
                            submitBackup();
                        }}
                    >
                        Backup Settings
                    </button>
                    <input
                        ref={fileInputRef}
                        id="file-input"
                        type="file"
                        style={{ display: "none" }}
                        onChange={handleFileChange}
                    />
                    <button
                        id="restore"
                        className="border rounded p-1 btn"
                        onClick={(event: any) => {
                            event.preventDefault();
                            handleUploadButtonClick();
                        }}
                    >
                        Restore Settings
                    </button>
                </div>
            </form>
        </div>
    );
}
