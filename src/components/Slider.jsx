import React from 'react';


const Slider = () => {
    return (
        <div className="carousel">
            <div id="slide1" className="carousel-item relative w-full">
                <img
                    src="https://i.pinimg.com/1200x/63/f1/e6/63f1e6632224abaf8de791c0507028eb.jpg"
                    className="w-full h-[350px] object-cover" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide4" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide2" className="carousel-item relative w-full">
                <img
                    src="https://i.pinimg.com/1200x/4d/d0/86/4dd086465cbdf4b88e765b0bfe317124.jpg"
                    className="w-full h-[350px] object-cover" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide3" className="carousel-item relative w-full">
                <img
                    src="https://i.pinimg.com/1200x/44/11/1f/44111fe847a17cadf999bd4b8f2cb28a.jpg"
                    className="w-full h-[350px] object-cover" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide4" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide4" className="carousel-item relative w-full">
                <img
                    src="https://i.pinimg.com/736x/c1/cf/64/c1cf641b1e3816aa7fdb3fc941e8f3ab.jpg"
                    className="w-full h-[350px] object-cover" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide3" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Slider;