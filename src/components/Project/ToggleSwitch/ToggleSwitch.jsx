import { useState } from "react"

export const ToggleSwitch = () => {
    const [isOn, setIsOn] = useState(false);

    function HandleClick() {
        setIsOn(!isOn);
    }
    return (
        <div className="flex min-w-screen min-h-screen items-center justify-center" onClick={HandleClick}>
            <div className={`w-100 h-50  flex items-center justify-center rounded-l-full  rounded-r-full ${isOn ? "bg-green-400" : "bg-gray-300 "} relative cursor-pointer transition-all duration-1200 ease-out    `}>
                <div className={`h-44 w-44  m-3 mt-3  rounded-full absolute  ${isOn ? "bg-green-500 border-6 border-amber-50 " : "bg-red-600"} transform transition-transform ${isOn ? "translate-x-26" : "-translate-x-24"} flex items-center justify-center`}>
                    <span className={` text-5xl font-bold text-amber-50  `}>{isOn ? "On" : "OFF"}</span>
                </div>
            </div>
        </div>

    )
}