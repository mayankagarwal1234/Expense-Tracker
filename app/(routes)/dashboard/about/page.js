import React from 'react';

function About() {
    return (
        <div className='p-3'>
            <h2 className='font-bold text-3xl'>Wallet Wizard -</h2>
            <p>
                Take Control of Your Finances Managing personal finances in today’s fast-paced world can be challenging, but the Expense Tracker App simplifies this process, helping users gain control over their spending and achieve their financial goals.
            </p>

            <h2 className='font-bold text-xl mt-4'>Key Features:</h2>
            <div className='p-3'>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* User-Friendly Interface:</h3>
                    <p>The app’s clean, intuitive design allows users to quickly log and categorize expenses with ease.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Real-Time Expense Logging:</h3>
                    <p>Users can record expenses as they happen, ensuring accurate and up-to-date tracking.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Automatic Categorization:</h3>
                    <p>Expenses are automatically sorted into categories like groceries, entertainment, and utilities, making it easier to analyze spending habits.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Budgeting Tools:</h3>
                    <p>Users can set monthly budgets for different categories and track their progress, helping them stay within their limits.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Detailed Reports and Analytics:</h3>
                    <p>The app generates visual reports and charts, providing insights into spending patterns over time.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Multi-Device Synchronization:</h3>
                    <p>Financial data is synced across smartphones, tablets, and desktops, ensuring access from anywhere.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Secure Data Storage:</h3>
                    <p>The app uses encryption and biometric login for enhanced data protection.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Customizable Alerts and Reminders:</h3>
                    <p>Users can set alerts for upcoming payments or when nearing budget limits, keeping them informed.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Receipt Scanning:</h3>
                    <p>The app allows users to scan receipts, automatically extracting and categorizing expenses.</p>
                </div>
                <div className='flex items-start mb-2'>
                    <h3 className='font-bold text-lg mr-2'>* Multi-Currency Support:</h3>
                    <p>The app supports transactions in different currencies, automatically converting them to the user’s base currency.</p>
                </div>
            </div>
            <div >
            <h2 className='font-bold text-xl mt-2 '>Why Use the Expense Tracker App?</h2>
            <p>
                The Expense Tracker App empowers users to gain financial clarity, achieve their savings goals, and reduce stress by providing an organized view of their finances. By offering budgeting tools, detailed reports, and customizable alerts, the app helps users make informed financial decisions and stay on track.
            </p>
            </div>
            <div >
            <h2 className='font-bold text-xl mt-2 '>Who Can Benefit?</h2>
            <p>Individuals and Families: Perfect for managing personal or household finances, tracking spending, and setting budgets.</p>
            <p>Freelancers and Small Business Owners: Useful for separating personal and business expenses, simplifying tax preparation.</p>
            <p>Travelers: Ideal for managing expenses across different currencies while traveling.</p>
            </div>
            <div>
            <h2 className='font-bold text-xl mt-2 p-2'>Conclusion</h2>
            <p>
                The Expense Tracker App is a comprehensive tool for anyone looking to manage their finances more effectively. With its robust features and secure data management, the app helps users take control of their spending, plan for the future, and achieve financial wellness. Whether you’re budgeting, saving, or simply tracking your expenses, the Expense Tracker App is your go-to solution for financial management.
            </p>
            </div>
        </div>
    );
}

export default About;
