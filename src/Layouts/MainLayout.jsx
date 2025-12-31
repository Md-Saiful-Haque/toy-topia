import React from 'react';
import Navbar from '../components/Navbar';
import Bannar from '../components/Bannar';
import Home from '../Pages/Home';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

const MainLayout = () => {
    return (
        <div>
            <header>
                <Navbar />
                <Bannar />
            </header>
            <section>
                <Outlet />
            </section>
            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default MainLayout;