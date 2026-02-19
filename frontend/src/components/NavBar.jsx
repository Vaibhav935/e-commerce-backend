import { NavLink } from 'react-router'

const NavBar = () => {
  return (
    <div className='w-full h-fit flex border-b-[1.5px] border-gray-600 sticky top-0 left-0 right-0 bg-[#FBFFF6]/90 z-9 '>
      <div className='w-55'></div>
    <div className='w-full py-2.5'>
        <div className='flex items-center justify-center gap-10 w-full'>
            <NavLink className={({isActive}) => isActive ? "underline font-semibold " : null} to={"/home"} >Home</NavLink>
            <NavLink className={({isActive}) => isActive ? "underline font-semibold " : null} to={"/products"} >Products</NavLink>
            <NavLink className={({isActive}) => isActive ? "underline font-semibold " : null} to={"/users"} >Users</NavLink>
            <NavLink className={({isActive}) => isActive ? "underline font-semibold " : null} to={"/profile"} >Profile</NavLink>
            <NavLink className={({isActive}) => isActive ? "underline font-semibold " : null} to={"/cart"} >Cart</NavLink>
        <div>
        
    </div>
    </div>
    </div>
    </div>
  )
}

export default NavBar
