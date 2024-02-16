import React from "react";
import FLInput from "./FLInput";
import "./SettingsForm.css";
import { Settings, initialSettings } from "./schemas";

export default function SecretsForm({
    currentSettings,
    submitUpdate,
    submitDelete
}: {
    currentSettings: Settings | undefined;
    submitUpdate: (v: Settings | undefined) => void;
    submitDelete: (v: Settings | undefined) => void;
}) {
    const custom_input = {
        width: "11.25rem",
        fontSize: "inherit"
    };

    const [settings, setSettings] = React.useState<Settings | undefined>(
        initialSettings
    );
    const [inputError, setInputError] = React.useState<boolean>(true);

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
            settings?.apSsid &&
            settings?.apSsid.length > 0 &&
            settings?.apPass &&
            settings?.apPass.length > 0 &&
            settings?.staSsid &&
            settings?.staSsid.length > 0 &&
            settings?.staPass &&
            settings?.staPass.length > 0 &&
            settings?.tz &&
            settings?.tz.length > 0 &&
            settings?.ntp &&
            settings?.ntp.length > 0 &&
            settings?.ntpAlt &&
            settings?.ntpAlt.length > 0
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
                        id="ap-ssid"
                        type="text"
                        name="ap-ssid"
                        label="AP SSID"
                        value={settings?.apSsid}
                        style={custom_input}
                        onChange={handleInputChange}
                        required={true}
                    />
                    <FLInput
                        id="ap-pass"
                        type="text"
                        name="ap-pass"
                        label="AP Password"
                        value={settings?.apPass}
                        style={custom_input}
                        onChange={handleInputChange}
                        required={true}
                    />
                </div>
                <div className="wifi-box">
                    <FLInput
                        id="sta-ssid"
                        type="text"
                        name="sta-ssid"
                        label="STA SSID"
                        value={settings?.staSsid}
                        style={custom_input}
                        onChange={handleInputChange}
                        required={true}
                    />
                    <FLInput
                        id="sta-pass"
                        type="text"
                        name="sta-pass"
                        label="STA Password"
                        value={settings?.staPass}
                        style={custom_input}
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
                    id="ntp_alt"
                    type="text"
                    name="ntp_alt"
                    label="Alt NTP Server"
                    value={settings?.ntpAlt}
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
                            submitDelete(settings);
                        }}
                    >
                        Reset
                    </button>
                </div>
            </form>
        </div>
    );
}
