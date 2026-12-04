
import Welcome from './Welcome.jsx'
import ProfileCard from './ProfileCard.jsx'
import ProductCard from './ProductCard.jsx'

function App() {
    return (
        <div style={{ padding: "20px" }}>

            <h1>TP React</h1>

            <Welcome />

            

            <h2>Liste des profils</h2>

            <div style={{
                display: "flex",
                flexWrap: "wrap"
            }}>

                <ProfileCard
                    name="Ayyoub"
                    speciality="Développement Multimédia et 3D"
                    description="Passionné par React."
                />

                <ProfileCard
                    name="Imane"
                    speciality="Design Graphique"
                    description="Création des interfaces web."
                />

                <ProfileCard
                    name="Youssef"
                    speciality="Développement Mobile"
                    description="Passionné par Flutter."
                />

            </div>

            

            <h2>Liste des produits</h2>

            <div style={{
                display: "flex",
                flexWrap: "wrap"
            }}>

                <ProductCard
                    name="Tablette"
                    price={6500}
                    description="tablette performante."
                    image="/mobile.png"
                />

                <ProductCard
                    name="Téléphone"
                    price={10500}
                    description="Smartphone avec écran HD."
                    image="/telephone.png"
                />

                <ProductCard
                    name="Ecouteurs"
                    price={450}
                    description="écouteurs audio sans fil."
                    image="/headphones.png"
                />

            </div>

        </div>
    )
}

export default App
