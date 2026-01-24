import github from '../icons/github.svg'
const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white'>
            <div className='mx-auto flex justify-around items-center px-4 py-5 h-14 '>
                <div className='logo font-bold text-2xl'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </div>
                {/* <ul>
                    <li className='flex gap-4'>
                        <a className='hover:font-bold' href="/">Home</a>
                        <a className='hover:font-bold' href="">About</a>
                        <a className='hover:font-bold' href="">Contact</a>
                    </li>
                </ul> */}
                <a
                    href="https://github.com/SyedHassanTahi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className='text-white bg-green-700 rounded-full flex justify-between items-center ring-white ring-1'
                >
                    <img className='invert p-1 w-10' src={github} alt="github logo" />
                    <span className='font-bold px-2'>GitHub</span>
                </a>

            </div>
        </nav>
    )
}

export default Navbar