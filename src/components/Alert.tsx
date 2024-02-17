import "./Alert.css";
import { APIResponseType } from "./schemas";

function Alert({
    show,
    setShow,
    alert
}: {
    show: boolean;
    setShow: (v: boolean) => void;
    alert: APIResponseType;
}) {
    return (
        <div style={{ display: "flex", justifyContent: "center" }}>
            <div className={`alert ${alert.status}`} hidden={!show}>
                <span className="message">{alert.message}</span>
                <span
                    className="close"
                    onClick={(event) => {
                        event.preventDefault();
                        setShow(false);
                    }}
                >
                    ✖
                </span>
            </div>
        </div>
    );
}

export default Alert;
