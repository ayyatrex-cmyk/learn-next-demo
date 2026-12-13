import React from 'react';
import Hello from "@/components/hello";

const Home = () => {
    console.log('Home page !');
    throw new Error("Not Implemented!");

    return (
        <div className="text-5xl underline">
            Welcome to Next.Js
            <Hello/>
        </div>
    );
};

export default Home;