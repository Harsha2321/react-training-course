import { useContext } from "react";
import { myContext } from "./MyContext";

export function Child() {

    const { count } = useContext(myContext);

    return (
        <>
            <h2>Count: {count}</h2>
        </>
    );
}