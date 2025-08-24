import { useState, useCallback ,useEffect, useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const[length,setLength]=useState(8)
  const[numberAllowed,setnumberAllowed] = useState(false)
  const[charAllowed,setCharAllowed]= useState(false)
  const[password,setPassword]=useState('')

  const passRef = useRef(null)

  const generatePassword = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*()_+" 

    for (let index = 1; index < length; index++) {
      const char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  },[length,numberAllowed,charAllowed])


  useEffect(()=> {
    generatePassword()
  },[length,charAllowed,numberAllowed])

  const copyPasswordToClipboard = ()=>{
    window.navigator.clipboard.writeText(password)
    passRef.current.select()
  }

  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
      <h1 className='text-3xl font-bold mb-2 text-center'>Password Generator</h1>
      <div className='flex shadow overflow-hidden rounded-lg mb-4'>
        <input className='outline-none w-full py-1 px-3'
        type="text" 
        value={password}
        placeholder='password'
        readOnly
        ref={passRef}
        />
        <button onClick={copyPasswordToClipboard}
        className='outline-none bg-blue-500 text-white py-0.5 px-3 shrink-0'>Copy </button>
      </div>
      <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range"
            min={6}
            max={50}
            value={length}
            className='cursor-pointer'
            onChange={(e)=> setLength(e.target.value)}  
            name="" 
            id="" 
            />
            <label htmlFor="length">Length:{length}</label>
            <div className='flex items-center gap-x-1'>
              <input type="checkbox" 
              defaultChecked={numberAllowed}
              onChange={()=>{
                setnumberAllowed((prev)=>{!prev}) // using a call back directly can guarantee that all the previous value and changed properly propagate
              }}
              name="" 
              id="" 
              />
              <label htmlFor="number">Number</label>
              <input type="checkbox" 
              defaultChecked={charAllowed}
              onChange={()=>{
                setCharAllowed((prev)=>{!prev}) // using a call back directly can guarantee that all the previous value and changed properly propagate
              }}
              name="" 
              id="" 
              />
              <label htmlFor="charInput">Characters</label>
            </div>
          </div>
      </div>
    </div>
  )
}

export default App
