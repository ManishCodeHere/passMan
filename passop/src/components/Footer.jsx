import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800 text-white flex flex-col justify-center items-center  w-full'>
            <div className='logo font-bold text-2xl'>
                <span className='text-green-700'>&lt;</span>
                pass
                <span className='text-green-500'>OP/&gt;</span>

            </div>
            <div className='flex justify-center items-center'>
                Created with <img className='w-7 mx-1' src="icon/heart.png" alt="" /> by CodeWithManish
            </div>
        </div>
    )
}

export default Footer
