import FLInput from "./FLInput";
import "./SettingsForm.css";

export default function SecretsForm() {
    const custom_input = {
        width: "11.25rem",
        fontSize: "inherit"
    };
    return (
        <div className="form-container">
            <form className="input-form">
                <div className="wifi-box">
                    <FLInput
                        id="ap-ssid"
                        type="text"
                        name="ap-ssid"
                        label="AP SSID"
                        value=""
                        style={custom_input}
                        onChange={() => {}}
                        required={true}
                    />
                    <FLInput
                        id="ap-password"
                        type="text"
                        name="ap-password"
                        label="AP Password"
                        value=""
                        style={custom_input}
                        onChange={() => {}}
                        required={true}
                    />
                </div>
                <div className="wifi-box">
                    <FLInput
                        id="sta-ssid"
                        type="text"
                        name="sta-ssid"
                        label="STA SSID"
                        value=""
                        style={custom_input}
                        onChange={() => {}}
                        required={true}
                    />
                    <FLInput
                        id="sta-password"
                        type="text"
                        name="sta-password"
                        label="STA Password"
                        value=""
                        style={custom_input}
                        onChange={() => {}}
                        required={true}
                    />
                </div>
                <FLInput
                    id="timezone"
                    type="text"
                    name="timezone"
                    label="Timezone"
                    value=""
                    onChange={() => {}}
                    required={true}
                />
                <FLInput
                    id="ntp-server"
                    type="text"
                    name="ntp-server"
                    label="NTP Server"
                    value=""
                    onChange={() => {}}
                    required={true}
                />
                <FLInput
                    id="alt-ntp-server"
                    type="text"
                    name="alt-ntp-server"
                    label="Alt NTP Server"
                    value=""
                    onChange={() => {}}
                    required={true}
                />
            </form>
        </div>
    );
}
