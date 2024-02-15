import "./Alert.css";

function Alert({
    show,
    setShow,
    variant,
    message
}: {
    show: boolean;
    setShow: (v: boolean) => void;
    variant: string;
    message: string;
}) {
    return (
        <div style={{ display: "flex", justifyContent: "center" }}>
            <div className={`alert ${variant}`} hidden={!show}>
                <span className="message">{message}</span>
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
