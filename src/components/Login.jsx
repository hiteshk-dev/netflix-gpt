import React,{useRef,useState} from 'react'
import Header from './Header'
import { checkValidation } from '../utils/checkvalidation'
import { useDispatch } from 'react-redux'
import { addUser } from '../utils/userSlice'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [message,setMessage] = useState('')
  const email = useRef(null)
  const password = useRef(null)

  function submitHandler(){
    const message = checkValidation(email.current.value,password.current.value)
    setMessage(message)
    if(message==null){
    dispatch(addUser({email:email.current.value,password:password.current.value}))
    navigate('/browse')
  }
  }
  return (
    <div>
      <Header/>
      <div className='absolute'>
      <img src="https://assets.nflxext.com/ffe/siteui/vlv3/1d8a9cc6-dbed-4bcc-9e40-d71d8cc8340b/web/IN-en-20251006-TRIFECTA-perspective_a6194aef-34d2-4b3a-b93f-d9cb871bdcd0_large.jpg"/>
      </div>
      <form onSubmit={(e)=>e.preventDefault()}className='absolute my-36 bg-black mx-auto bg-opacity-80 left-0 right-0 text-white p-4 w-[25%] rounded'>
        <h1 className='p-4 font-bold text-3xl'>Sign In</h1>
        <input ref={email} className='p-4 bg-gray-700 my-4 w-full' type='email' placeholder='Email Address'/>
        <input ref={password} className='p-4 bg-gray-700 my-4 w-full' type='password' placeholder='Password'/>
        {message && <h1 className='text-lg text-bold text-red-700'>{message}</h1>}
        <button className='p-4 bg-red-700 my-4 w-full rounded' onClick={submitHandler}>Sign In</button>
        <p className='text-sm p-4 '>New to Netflix? Sign In Now</p>
      </form>
    </div>
  )
}

export default Login
