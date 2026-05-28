import React from 'react'

export const Bottom = (props) => {

  const { currentVal, setPageVal } = props

  return (
    <div className="fixed bottom-0 p-4 w-full h-[60px] bg-gradient-to-br from-red-700 via-red-950 to-black flex items-center justify-center gap-6 border-t-1 border-t-amber-50">

      <button className={`px-4 py-2 rounded text-white font-bold transition-all
  ${currentVal === 1
          ? "bg-gray-500 cursor-not-allowed opacity-50"
          : "bg-blue-500 hover:bg-blue-700 active:scale-95 cursor-pointer"
        }`}
        disabled={currentVal == 1}
        onClick={() => {
          if (currentVal > 1) {
            setPageVal(currentVal - 1)
          }
        }}>Prev</button>

      <h3 className='font-bold text-[18px] text-white'>Page {currentVal}</h3>

      <button className={`px-4 py-2 rounded text-white font-bold transition-all
  ${currentVal === 68
          ? "bg-gray-500 cursor-not-allowed opacity-50"
          : "bg-blue-500 hover:bg-blue-700 active:scale-95 cursor-pointer"
        }`}
        disabled={currentVal == 68}
        onClick={() => {
          if (currentVal >= 1 && currentVal < 68) {
            setPageVal(currentVal + 1)
          }
        }}>Next</button>
    </div>
  )
}
