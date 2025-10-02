import React from 'react';
import PricingFeatures from './PricingFeatures';

const PricingCard = ({ pricing }) => {
    const { name, price, description, features } = pricing;
    return (
        <div className="border bg-cyan-400 rounded-xl p-5 text-center">
            {/* Card Header */}
            <div className="">
                <h1 className="text-5xl">{name}</h1>
                <h4 className="text-xl font-bold my-3">{price}</h4>
            </div>
            {/* Card body */}
            <div className="border bg-green-300 rounded-xl p-5">
                <p>{description}</p>
                {features.map((feature, index) => (
                    <PricingFeatures
                        key={index}
                        feature={feature}></PricingFeatures>
                ))}
            </div>
            <button className="border-black btn w-full rounded-xl mt-4 bg-green-300">
                Subscribe
            </button>
        </div>
    );
};

export default PricingCard;
