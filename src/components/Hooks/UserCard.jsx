export const UserCard = (props) => {
    // console.log(props);

    const { name, age } = props.users;
    return (
        <li key={props.index}>
            <div className="flex gap-6 m-4">
                <h1>{name}</h1>
                <h1>{age}</h1>
            </div>
        </li>
    )
}