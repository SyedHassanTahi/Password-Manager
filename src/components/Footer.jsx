import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800 text-white flex flex-col justify-center items-center w-full'>
            <div className='logo font-bold text-2xl'>
                <span className='text-green-500'>&lt;</span>
                Pass
                <span className='text-green-500'>OP/&gt;</span>
            </div>
            <div>
                <p className='text-center py-2'>© 2024 PassOP. All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer
