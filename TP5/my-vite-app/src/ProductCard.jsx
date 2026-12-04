
function ProductCard({ name, price, description, image }) {
    return (
        <div style={{
            border: "1px solid gray",
            borderRadius: "10px",
            padding: "20px",
            width: "250px",
            margin: "10px",
            textAlign: "center",
            backgroundColor: "#ffffff"
        }}>

            <img
                src={image}
                alt={name}
                style={{
                    width: "70%",
                    height: "70px",
                    objectFit: "contain"
                }}
            />

            <h2>{name}</h2>

            <p>{description}</p>

            <h3 style={{ color: "green" }}>
                {price} DH
            </h3>

        </div>
    )
}

export default ProductCard
