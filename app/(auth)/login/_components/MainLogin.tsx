"use client"
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const MainLogin = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()
    const loginUser = async () => {
        try {
            const res = await axios.post("http://localhost:3000/auth/login", {
                email,
                password
            })
            localStorage.setItem('token', res.data.token)
            localStorage.setItem('userId', res.data.userId)
            setEmail('')
            setPassword('')
            alert('Success!')
            router.push('/')
        } catch (error: any) {
            alert(`Error ${error}`)

        }

    }

    return (
        <div className='min-h-screen '>
            <div className="max-w-[460px] mx-auto">
                <div className="flex justify-center text-white py-10">
                    <Card className='w-full px-4 space-y-4 '>
                        <h2 className='text-center font-bold text-6xl mb-10'>Login</h2>

                        <div className="space-y-4">
                            <h2 className='font-semibold'>Email</h2>
                            <Input onChange={(e) => setEmail(e.target.value)} placeholder='someone@gmail.com' />
                        </div>
                        <div className="space-y-4">
                            <h2 className='font-semibold'>Password</h2>
                            <Input type='password' onChange={(e) => setPassword(e.target.value)} placeholder='******' />
                        </div>
                        <div className="flex gap-2">
                            <h3 className='text-sm text-gray-500'>No Account?</h3>
                            <Link href={'/register'} className='text-sm font-semibold'>Register</Link>
                        </div>
                        <Button onClick={loginUser} type='submit'>
                            Submit
                        </Button>
                    </Card>

                </div>
            </div>
        </div>
    )
}

export default MainLogin