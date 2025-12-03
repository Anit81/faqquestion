import { useState } from 'react'
import './App.css'

function App() {
  const [open,setOpen] = useState(false)

  function toggle(){
    setOpen(prev => !prev)
  }

  return (
    <>
    <div className='eneral'>
    <div className='head'>
    <img src='/star.png' alt='star' />
    <span>FAQS</span>
    </div>
    <div className='minus-div'>
      <span  onClick={toggle}>what is frontend mentor,and how will it help me?</span>
        <img src='/minus.png'  alt='minusbar'/>
    </div>
   
     {open && <p className='frontend'>Frontend mentor offers realistic coding challanges to help developers improve their frontend coding skills with project in HTML,CSS and javascript. It is suitable for all levels and ideal for portfoilio buliding</p> }
     <p className='line-throuh'></p>
     <div className='plus-div'>
     <span>Is Frontend Mentor free?</span>
     <img src='/plus.png' alt='plusbar'/>
     </div>
     <p className='line-throuh'></p>
     <div className='plus-div'>
     <span>Can i use Frontend Mentor in my portfoilio?</span>
     <img src='/plus.png' alt='plusbar' />
     </div>
     <p className='line-throuh'></p>
     <div className='plus-div'>
      <span className='last'>How can i get help if i'm stuck on a challange?</span>
      <img className='last' src='/plus.png' alt='plusbar' />
     </div>
    </div>
    </>
  )
}

export default App
