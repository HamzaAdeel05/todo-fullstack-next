"use client"
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

// Define a proper Todo type
interface Todo {
    _id: string
    list: string
    createdAt?: string
    updatedAt?: string
}

const MainViewDiv = () => {
    const userId = localStorage.getItem('userId')
    const token = localStorage.getItem('token')
    const router = useRouter()
    console.log('userId', userId);
    console.log('token', token);

    const [todo, setTodo] = useState('')
    const [todos, setTodos] = useState<Todo[]>([])
    const [editValue, setEditValue] = useState('');
    const [editValueId, setEditValueId] = useState<string | null>(null)
    const fetchTodos = async () => {
        if (!token) {
            router.push('/login')

        }
        try {
            const res = await axios.get(`http://localhost:3000/todos/${userId}`)
            setTodos(res.data)
        } catch (error) {
            console.error("Error fetching todos:", error)
        }
    }
    const deleteTodo = async (id: string) => {
        try {
            const res = await axios.delete(`http://localhost:3000/todos/${id}`)
            setTodos((prev) => prev.filter(todo => todo._id !== id))
        } catch (error: any) {
            console.error("Error deleting todos:", error)
        }
    }
    const updateTodo = async (id: string) => {
        try {
            const { data } = await axios.patch(`http://localhost:3000/todos/${id}`, {
                list: todo ?? editValue
            }
            )
            setTodos((prev) => prev.map(todo => todo._id === id ? data : todo))
            setEditValue('')
            setTodo('')
            setEditValueId(null)
        } catch (error: any) {
            console.error("Error Updating todos:", error)
        }
    }

    // Add a new todo
    const addTodo = async () => {
        if (!todo) return
        try {
            await axios.post("http://localhost:3000/todos", { list: todo, userId: userId })
            setTodo('')
            fetchTodos()
        } catch (error) {
            console.error("Error adding todo:", error)
        }
    }
    const logOut = () => {
        localStorage.removeItem("token");
        router.push('/login')

    }
    useEffect(() => {
        fetchTodos()
    }, [])

    return (
        <div className='p-6'>
            <Card className='px-8'>
                <div onClick={logOut} className="flex justify-end">
                    <Button variant={"destructive"}>Logout</Button>
                </div>
                <div className="max-w-7xl mx-auto space-y-7">
                    <h2 className='text-4xl text-center font-bold'>Todo list</h2>

                    <div className="flex flex-col gap-6">
                        <Input
                            value={todo}
                            onChange={(e) => setTodo(e.target.value)}
                            className='w-100'
                            placeholder="Enter a todo"
                        />
                        <Button onClick={editValueId ? () => updateTodo(editValueId) : addTodo} type='button' className='bg-blue-800'>{editValueId ? 'Update' : 'Submit'}</Button>
                    </div>

                    <ul className='list-disc'>
                        {todos.map((t) => (
                            <div key={t._id} className="flex justify-between space-y-4">
                                <>
                                    <li>{t.list}</li>
                                    <div className="space-x-2">
                                        <Button
                                            onClick={() => {
                                                setEditValueId(t._id)
                                                setEditValue(t.list)
                                                setTodo(t.list)
                                            }}
                                            className='bg-yellow-600'
                                        >Edit

                                        </Button>
                                        <Button
                                            onClick={() => deleteTodo(t._id)}
                                            variant='destructive'
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </>
                            </div>
                        ))}
                    </ul>
                </div>
            </Card >
        </div >
    )
}

export default MainViewDiv
