import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
type MoodOutputProps = {
  subject?: string;
  body?: string;
  onReset?: () => void;
}
export default function MoodOutput({ subject, body, onReset }: MoodOutputProps) {
  return (
    <div className='space-y-4 '>
      <div>
        <label htmlFor="" className='block font-medium'>Subject:</label>
        <Input value={subject} readOnly className='bg-gray-100' />
      </div>
      <div>
        <label htmlFor="" className='block font-medium'>Body:</label>
        <Textarea value={body} readOnly className='bg-gray-100 ' />
      </div>
      
        <Button className='w-full' variant="destructive" onClick={onReset}>Reset</Button>
     
    </div>
  )
}
