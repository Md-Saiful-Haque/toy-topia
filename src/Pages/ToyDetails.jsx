import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ToyDetailsCard from '../components/ToyDetailsCard';
import { useLoaderData, useParams } from 'react-router';
import Footer from '../components/Footer';

const ToyDetails = () => {
    const data = useLoaderData()
    const { id } = useParams()
    const [toys, setToys] = useState({})
    //console.log(data, id , toys)

    useEffect(() => {
        const toyDetails = data.find(toy => toy.toyId == id)
        setToys(toyDetails)
    }, [data, id])

    return (
        <div>
            <title>Toys Project - ToyDetails</title>
            <Navbar />
            <main className='bg-[#f3f3f3] pt-10'>
                <div className='max-w-[1200px] mx-auto p-3.5 md:p-0'>
                    <ToyDetailsCard toys={toys} />
                </div>
            </main>
            <Footer />
        </div>

    );
};

export default ToyDetails;