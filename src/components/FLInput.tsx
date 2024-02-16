import "./FLInput.css";

export default function FLInput({
    id,
    type,
    name,
    label,
    value,
    onChange,
    style,
    required
}: {
    id: string;
    type: string;
    name: string;
    label: string;
    value: string | number | undefined;
    onChange: any;
    style?: any;
    required: boolean;
}) {
    return (
        <div className="input-container">
            <input
                id={id}
                className="form-field"
                type={type}
                name={name}
                value={value}
                onChange={(event: any) => {
                    event.preventDefault();
                    onChange(event);
                }}
                style={style}
                required={required}
            />
            <label className={value ? "filled" : ""}>{label}</label>
        </div>
    );
}
