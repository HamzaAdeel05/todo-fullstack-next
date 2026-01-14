"use client"
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

const MainRegister = () => {
    const router = useRouter()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const RegisterUser = async () => {
        if (!name || !email || !password) {
            alert("Please fill all the fields")
        }
        try {
            const res = await axios.post(("http://localhost:3000/auth/register"), {
                name,
                email,
                password
            })
            console.log(res.data);

            setName('')
            setEmail('')
            setPassword('')
            alert('Registration successful!')
            router.push('/login')

        } catch (error: any) {
            console.error('Error', error)
        }
    }
    return (
        <div className='min-h-screen '>
            <div className="max-w-[460px] mx-auto">
                <div className="flex justify-center text-white py-10">
                    <Card className='w-full px-4 '>
                        <h2 className='text-center font-bold text-6xl mb-10'>SignUp</h2>
                        <div className="space-y-4">
                            <h2 className='font-semibold'>Name</h2>
                            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder='Name*' />
                        </div>
                        <div className="space-y-4">
                            <h2 className='font-semibold'>Email</h2>
                            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='someone@gmail.com' />
                        </div>
                        <div className="space-y-4">
                            <h2 className='font-semibold'>Password</h2>
                            <Input type='password' value={password} onChange={(e) => setPassword(e.target.value)} placeholder='******' />
                        </div>
                        <Button onClick={RegisterUser} type='submit'>Submit</Button>
                    </Card>

                </div>
            </div>
        </div>
    )
}

export default MainRegister