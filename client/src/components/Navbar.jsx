import React from 'react'

export const Navbar = () => {
  return (
    <>
    <nav className='bg-purple-200 flex justify-around items-center px-4 h-14'>
        <div className='logo font-bold justify-items-start'>PassOp</div>
        <ul>
            <li className='flex gap-6'>
                <a href="#" className='hover:font-bold'> Home</a>
                <a href="#" className='hover:font-bold'> about</a>
                <a href="#" className='hover:font-bold'> contact</a>
                <a href="#" > career</a>
            </li>
        </ul>

    </nav>
    
    </>
  )
}
