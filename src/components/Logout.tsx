"use client"

import { authClient } from '@/lib/auth-client'
import { redirect } from 'next/navigation'

const Logout = () => {

    const handleClick = async()=>{

        await authClient.signOut({
            fetchOptions: {
                onSuccess: ()=>{
                    redirect("/")
                }
            }
        })
    }


  return (
    <div>
        <button onClick={handleClick} className='bg-orange-700 px-4 py-1 rounded-full cursor-pointer'>Logout</button>
    </div>
  )
}

export default Logout