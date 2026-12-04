
function ProfileCard({ name, speciality, description }) {
    return (
        <div style={{
            border: "1px solid gray",
            borderRadius: "10px",
            padding: "20px",
            width: "250px",
            margin: "10px",
            backgroundColor: "#f0f5ff"
        }}>

            <h2>{name}</h2>
            <h3>{speciality}</h3>
            <p>{description}</p>

        </div>
    )
}

export default ProfileCard
