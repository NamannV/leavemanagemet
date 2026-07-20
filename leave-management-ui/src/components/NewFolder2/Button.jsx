export default function Button({
    children,
    className = "",
    ...props
}) {

    return (

        <button

            {...props}

            className={`gradient text-white rounded-xl px-5 py-3 font-semibold hover:scale-105 transition ${className}`}

        >

            {children}

        </button>

    );

}