import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import blogImg from '../assets/blog.jpg'

const Blog = () => {
    return (
        <div>
            <title>Toys Project - Blog</title>
            <Navbar />
            <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-10 gap-4 mt-10'>
                <div className='md:col-span-3'>
                    <img className='rounded-[16px] flex justify-center items-center object-cover p-2.5' src={blogImg} alt="" />
                </div>
                <div className='md:col-span-7 bg-[#f3f3f3] p-3'>
                    <h1 className='font-bold text-3xl'>Discover the Perfect Toy: A Look at the Latest & Greatest!</h1>
                    <div className='space-y-3 mt-2'>
                        <p>Are you on the hunt for a fantastic gift, or just looking to bring some new fun into your home? We've compiled a sneak peek at some of the most exciting toys available right now, spanning everything from high-speed fun to creative calm. Take a look at what's topping the charts in play value!</p>
                        <h2 className='font-bold text-2xl'>1. For the Thrill Seeker: The Remote Control Car</h2>
                        <p>If your child loves action and the great outdoors, the Remote Control Car is a must-have.</p>
                        <ul className='list-disc px-7'>
                            <li className='font-medium'>Seller: Speedy Toys </li>
                            <li className='font-medium'>Price: $39.99</li>
                            <li className='font-medium'>Rating: 4.3 stars</li>
                            <li className='font-medium'> Availability: 45 units</li>
                            <li className='font-medium'>Description: "Fast RC car for outdoor play."</li>
                            <li className='font-medium'>SubCategory: Vehicles</li>
                        </ul>
                        <p>With a strong rating, this RC car promises high-speed thrills and robust outdoor fun. It's the ideal toy for getting kids outside and encouraging active play.</p>
                    </div>
                    <div className='space-y-3 mt-10'>
                        <h2 className='font-bold text-2xl'>2. Unleash Creativity: The Art & Craft Kit</h2>
                        <p>For the budding artist, nothing beats a comprehensive kit to spark imagination.</p>
                        <ul className='list-disc px-7'>
                            <li className='font-medium'>Seller: Creative Kids </li>
                            <li className='font-medium'>Price: $24.99</li>
                            <li className='font-medium'>Rating: 4.6 stars</li>
                            <li className='font-medium'> Availability: 50 units</li>
                            <li className='font-medium'>Description: "Everything a child needs to make fun crafts."</li>
                            <li className='font-medium'>SubCategory: Arts</li>
                        </ul>
                        <p>Boasting an excellent 4.6-star rating, this kit is highly praised by parents for offering a wide variety of materials. It's an affordable way to foster creativity and keep little hands busy for hours.</p>
                    </div>
                    <div className='space-y-3 mt-10'>
                        <h2 className='font-bold text-2xl'>3. Family Fun & Focus: The 500-Piece Puzzle</h2>
                        <p>Looking for a screen-free activity that the whole family can enjoy? A challenging puzzle is the answer.</p>
                        <ul className='list-disc px-7'>
                            <li className='font-medium'>Seller: Puzzle House </li>
                            <li className='font-medium'>Price: $14.99</li>
                            <li className='font-medium'>Rating: 4.4 stars</li>
                            <li className='font-medium'> Availability: 200 units</li>
                            <li className='font-medium'>Description: "Challenging 500 piece puzzle for family time."</li>
                            <li className='font-medium'>SubCategory: Puzzles</li>
                        </ul>
                        <p>Priced under $15 and with plenty of stock, this 500-Piece Puzzle is a fantastic value. It's perfect for developing problem-solving skills and creating memorable family moments.</p>
                    </div>
                    <div className='space-y-3 mt-10'>
                        <h2 className='font-bold text-3xl'>Completing the Wishlist & Tying it All Together</h2>
                        <p>We've covered the RC Car, the Art Kit, and the Puzzle. Let's shine a light on one more essential category that brings comfort and joy—the classic plush toy—and then see how these diverse items fit into the wider world of play.</p>
                        <h3 className='font-bold text-2xl'>4. For the Cuddler: The Comfort Plush Toy</h3>
                        <p>Every child needs a soft companion for quiet time, bedtime, and imaginative adventures. The <span className='font-bold'>Comfort Plush Toy</span> is the perfect snuggle buddy.</p>
                        <ul className='list-disc px-7'>
                            <li className='font-medium'>Seller: The Plush Company </li>
                            <li className='font-medium'>Price: $19.99</li>
                            <li className='font-medium'>Rating: 4.8 stars</li>
                            <li className='font-medium'> Availability: 150 units</li>
                            <li className='font-medium'>Description: "Super soft and huggable plush toy."</li>
                            <li className='font-medium'>SubCategory: Plush</li>
                        </ul>
                        <p>With an exceptional 4.8-star rating and a generous stock of 150 units, this plush is clearly a fan favorite for its quality and softness. Plush toys align perfectly with the growing trend of <span className='font-bold'>"Play for Emotional Health,"</span> providing comfort and a means for children to regulate emotions and de-stress.</p>
                        <h4 className='font-bold mt-10'><i>Whether you need a thrilling outdoor toy, a comprehensive creative set, or a classic family game, this current selection offers something for every interest and every budget. Happy playing!</i></h4>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Blog;