import { useDispatch } from "react-redux";

export function ButtonCustom ({ btnName, className }) {
    const dispatch = useDispatch();
    console.log(className);
    const onClick = () => {
        dispatch({ type: 'counter/increment' });
    };

    return (
        <button
            onClick={onClick}
            className={`px-4 py-2 bg-pink-500 text-white rounded ${className}`}
        >
            {btnName}
        </button>
    );
}