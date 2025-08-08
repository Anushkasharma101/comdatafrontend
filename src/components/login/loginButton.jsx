import React from 'react'

const loginButton = ({text,onClick}) => {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 w-full h-full"
    >
      {text}
    </button>
  )
}

export default loginButton