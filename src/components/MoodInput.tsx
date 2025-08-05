"use client"
import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
type MoodInputProps = {
     mood: string;
     setMood: (mood: string) => void;
     onGenerate: () => void;
     disabled?: boolean;
}
export default function MoodInput({ mood, setMood, onGenerate, disabled = false }: MoodInputProps) {
  return (
    <div className='space-y-4'>
            <Input placeholder='How are you feeling today? (happy,sad,angry)' value={mood} onChange={(e) =>setMood(e.target.value)}
                 disabled={disabled}
            
            />
            <Button className='w-full' onClick={onGenerate} disabled={disabled}>Generate Email</Button>
    </div>
  )
}
