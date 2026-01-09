import { useState } from "react"

export const IncrementApp = () => {
    const [value, setvalue] = useState(0);
    function Increment() {
        setvalue(value + 1);
    }
    function Decrement() {
        if(value>0)
        setvalue(value - 1);
    }
    return (
        <div className="min-h-screen min-w-screen flex items-center justify-center ">
            <div className="items-center">

                <h1 className="text-center text-4xl">{value}</h1>
                <div className="">
                    <button onClick={Increment} className="text-3xl py-3 px-5  mt-2.5 mx-3.5 border-2 rounded-2xl bg-blue-600">Increment</button>
                    <button onClick={Decrement} className="text-3xl py-3 px-5  mt-2.5 mx-3.5 border-2 rounded-2xl bg-blue-600">Decrement</button>
                </div>
            </div>
        </div>
    )

}