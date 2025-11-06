import React from 'react'

import goldStar from '@/public/tvs/tv1.png'
import Image from 'next/image'
import { TvModel } from '@/utils/data/tv'

const Goldstar = ({tvModelName} : TvModel) => {
  return (
    <div className='p-1 px-2 border text-black border-gray-300  bg-gray-200 brand-size rounded-lg font-medium'>{tvModelName}</div>
  )
}

export default Goldstar