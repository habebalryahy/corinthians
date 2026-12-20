import { Container } from './components/index'
import { Header, Footer } from './section/index'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { Home, Profile } from './Pages/index'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle'

import './App.css'
const App = () => {
    return (
        <>
            <Router>
                <Header />

                <Container>
                    <Routes>
                        <Route path='/' element={<Home />} />
                        <Route path='/Profile' element={<Profile />} />

                    </Routes>
                </Container>
                < Footer />
            </Router>


        </>
    )
}












export default App