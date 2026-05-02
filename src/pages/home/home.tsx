import Navbar from "../../components/navbar/navbar"
import Header from "../../components/header/header"
import Support from "../../components/section/support"
import Event from "../../components/event/event"
import Footer from "../../components/footer/footer"

export default function Home() {
    return (
        <>
            <main>
                <Navbar />
                <Header />

                <Support />
                <Event />
                <Footer />
            </main>
        </>
    )
}
