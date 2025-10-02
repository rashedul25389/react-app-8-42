import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const studentMarks = [
    {
        id: 1,
        name: 'Alice',
        math: 85,
        english: 78,
        science: 92,
    },
    {
        id: 2,
        name: 'Bob',
        math: 74,
        english: 81,
        science: 69,
    },
    {
        id: 3,
        name: 'Charlie',
        math: 90,
        english: 85,
        science: 88,
    },
    {
        id: 4,
        name: 'David',
        math: 67,
        english: 72,
        science: 70,
    },
    {
        id: 5,
        name: 'Eva',
        math: 80,
        english: 95,
        science: 89,
    },
    {
        id: 6,
        name: 'Frank',
        math: 92,
        english: 76,
        science: 84,
    },
    {
        id: 7,
        name: 'Grace',
        math: 88,
        english: 91,
        science: 94,
    },
    {
        id: 8,
        name: 'Helen',
        math: 73,
        english: 85,
        science: 77,
    },
    {
        id: 9,
        name: 'Ian',
        math: 69,
        english: 74,
        science: 71,
    },
    {
        id: 10,
        name: 'Jack',
        math: 95,
        english: 89,
        science: 93,
    },
];

const ResultRechart = () => {
    return (
        <div className="mt-15">
            <LineChart width={800} height={300} data={studentMarks}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Line dataKey={'math'}></Line>
                <Line dataKey="english" stroke="red"></Line>
            </LineChart>
        </div>
    );
};

export default ResultRechart;
 