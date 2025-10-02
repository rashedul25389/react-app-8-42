import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingFeatures = ({ feature }) => {
    return (
        <div className="mt-3">
            <p className="flex">
                <CircleCheckBig className="mr-2"></CircleCheckBig> {feature}
            </p>
        </div>
    );
};

export default PricingFeatures;
