import { useState } from "react"
import { UserCard } from "./UserCard"

export const DerivedState = () => {
    const [Users, setUsers] = useState([
        { name: "Dhaval", age: 21 },
        { name: "Rakesh", age: 49 },
        { name: "Ramila", age: 45 },
        { name: "Hemangi", age: 24 },
    ]);
    const avgAge = (Users.reduce((accum, currElem) => accum + currElem.age, 0)) / Users.length;
    return (
        <div className="">
            <h1>Users list</h1>
            <ul>
                {
                    Users.map((currElem, index) => (
                        <UserCard users={currElem} index={index} />
                    )
                    )
                }
            </ul>
            <h1>There are total {Users.length} users</h1>
            <h1>The avg of the family is {avgAge}</h1>
        </div>

    )
}