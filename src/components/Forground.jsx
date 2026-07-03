import React, { useRef, useState } from 'react'
import Card from './Card'

const Forground = () => {

  const ref = useRef(null)

  const data = [
    {
    desc: "ipsum, dolor sit amet consectetur adipisicing elit. Eum voluptas id a nam, veritatis laborum.",
     filesize: ".10mb",
     close: true,
     tag: {isOpen: true, tagtitle: "Download Now", tagcolor: "blue"},
    },
        {
    desc: "ipsum, dolor sit amet consectetur adipisicing elit. Eum voluptas id a nam, veritatis laborum.",
     filesize: ".6mb",
     close: true,
     tag: {isOpen: false, tagtitle: "Download Now", tagcolor: "green"},
    },
        {
    desc: "ipsum, dolor sit amet consectetur adipisicing elit. Eum voluptas id a nam, veritatis laborum.",
     filesize: "1.3mb",
     close: true,
     tag: {isOpen: true, tagtitle: "Upload", tagcolor: "green"},
    },
    {
      desc: "ipsum, dolor sit amet consectetur adipisicing elit. Eum voluptas id a nam, veritatis laborum.",
     filesize: ".9mb",
     close: true,
     tag: {isOpen: true, tagtitle: "Upload", tagcolor: "green"},
    }
  ]

  
  return (
    <div ref={ref} className='fixed top-0 left-0 z-3 w-full h-full flex gap-10 flex-wrap p-5'>
      {data.map((item, index) => (
        <Card data={item} reference = {ref} />
      ))}
    </div>
  )
}

export default Forground