import { Profilecard } from "./ProfileCard"
function Profile() {
    return (
        <div>
            <h1>Profile card challenge</h1>
            <Profilecard
                name="Dhaval"
                age={21}
                greetings={
                    <div>
                        <h2>This is just a random text.</h2>
                    </div>
                }
            >
                <p>Hobbie :coding , debugging </p>
                <button className="p-2.5 border-2 rounded-2xl">contact</button>
            </Profilecard>
             <Profilecard
                name="Krihsna"
                age={22}
                greetings={
                    <div>
                        <h2>Horny bitch</h2>
                    </div>
                }
            >
                <p>Hobbie :coding , debugging </p>
                <button className="p-2.5 border-2 rounded-2xl">contact</button>
            </Profilecard>
        </div>
    )
}

export default Profile;