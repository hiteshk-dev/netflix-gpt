import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { removeUser } from '../utils/userSlice'

const Header = () => {
  const dispatch = useDispatch()
  const user = useSelector(store=>store.user)
  const navigate = useNavigate()

  console.log('Header component rendered, user:', user) // Add this

  useEffect(()=>{
    console.log('useEffect running, user:', user)
    if(user){
      console.log('User exists, navigating to /browse')
      navigate('/browse')
    }
    else{
      console.log('User is null, navigating to /')
      navigate('/')
    }
  },[])

  const signOut = () =>{
    dispatch(removeUser())
    navigate('/')
  }

  return (
    <div className='px-16 absolute w-screen z-10  bg-gradient-to-b from-black flex justify-between'>
      <img className='w-48' src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-08-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/0198e689-25fa-7d64-bb49-0f7e75f898d2/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"/>
      {user && <div className='m-4'>
        <img src='https://occ-0-3752-3646.1.nflxso.net/dnm/api/v6/vN7bi_My87NPKvsBoib006Llxzg/AAAABWHwk9T_pV0xwh3qNnsqDHzMMwdoVXMlbNmSTmbon3-Pf3JVUOAWzIbk8EpYNsSkZ7kFHSZRw-0WLJAPcrvWDUiIIivqBtE.png?r=ab6'/>
        <button className='text-white' onClick={signOut}>Sign Out</button>
      </div>}
    </div>
  )
}

export default Header