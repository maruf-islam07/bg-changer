import { useState } from 'react'

function App() {
  const [color, setColor] = useState('red')

  return (
    <div className="w-full h-screen duration-20"
    style={{backgroundColor: color}}>
        <div className='fixed flex justify-center bottom-12 inset-x-0 px-2' >
          <div className=' flex flex-wrap gap-4 justify-center bg-white px-3 py-2 rounded-3xl'>
              <button onClick={()=> setColor("red")}
               className='outline-none px-4 py-1 rounded-full text-white shadow-lg font-bold'
              style={{backgroundColor: "red"}}> 
                  Red
              </button>
              <button onClick={()=> setColor("green")}
               className='outline-none px-4 py-1 rounded-full text-white shadow-lg font-bold'
              style={{backgroundColor:"Green"}}> 
                 Green
              </button>
              <button onClick={()=> setColor("Pink")}
               className='outline-none px-4 py-1 rounded-full text-white shadow-lg font-bold '
              style={{backgroundColor:"Pink"}}> 
                  Pink
              </button>
              <button onClick={()=> setColor("Blue")}
               className='outline-none px-4 py-1 rounded-full text-white shadow-lg font-bold'
              style={{backgroundColor:"Blue"}}> 
                  Blue
              </button>
              <button onClick={()=> setColor("orange")}
               className='outline-none px-4 py-1 rounded-full text-white shadow-lg font-bold'
              style={{backgroundColor:"orange"}}> 
                 Orange
              </button>
              <button onClick={()=> setColor("gray")}
              className='outline-none px-4 rounded-full bg-gray-500  '>
                Gray
              </button>
          </div>
          

        </div>
    </div>
  )
}

export default App
