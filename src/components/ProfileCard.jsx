export const Profilecard = (props) => {
    const { name, age, greetings , children } = props;
    return (
        <div className="m-10">
            <h1 className="pb-2">The name of the person is : {name}</h1>
            <h1 className="pb-2">The age of the person is : {age}</h1>
            <h1 className="pb-2">{greetings}</h1>
            <div className="pt-2">

            <p >{children}</p>
            </div>
        </div>
    )
}