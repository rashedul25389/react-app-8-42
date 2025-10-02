import { Suspense } from 'react';
import './App.css';
import DaisyNav from './components/Navbar/DaisyNav';
import Navbar from './components/Navbar/Navbar';
import PricingOptions from './components/PricingOptions/PricingOptions';
import Loading from './components/Loading';
import ResultRechart from './components/Rechart/ResultRechart';
import axios from 'axios';
import MarksChart from './components/MarksChart/MarksChart';

const pricingPromise = fetch('Pricing.json').then((res) => res.json());
const marksPromise = axios.get('marksData.json');

function App() {
    return (
        <>
            <header>
                <Navbar></Navbar>
                {/* <DaisyNav></DaisyNav> */}
            </header>

            <main className=" mx-7">
                <Suspense fallback={<Loading></Loading>}>
                    <PricingOptions
                        pricingPromise={pricingPromise}></PricingOptions>
                </Suspense>
                <Suspense fallback={<Loading></Loading>}>
                    <MarksChart marksPromise={marksPromise}></MarksChart>
                </Suspense>
                <ResultRechart></ResultRechart>
            </main>
        </>
    );
}

export default App;
