import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const AccordionContentSection = () => {
  return (
     <Accordion type="single" collapsible>

        <AccordionItem value="item-1">            
          <AccordionTrigger className='text-lg font-bold'>Step 1: Select Your TV Model Year</AccordionTrigger>
          <AccordionContent className='flex flex-col gap-3'>
            <p>Choose the year category that best represents the model of your LG TV — from the classics to the modern favorites.</p>
            <p className='italic text-gray-500'>Remember: the older your TV, the higher your legacy points!</p>
          </AccordionContent>
        </AccordionItem>



        <AccordionItem value="item-2">            
          <AccordionTrigger className='text-lg font-bold'>Step 2: Upload a Clear Photo</AccordionTrigger>
          <AccordionContent className='flex flex-col gap-3'>
            <p>Snap and upload a clear photo of your LG TV showing its full frame.</p>
            <p className='italic text-gray-500'>We want to see the legend that’s been part of your story!</p>
          </AccordionContent>
        </AccordionItem>


        <AccordionItem value="item-3">            
          <AccordionTrigger className='text-lg font-bold'>Step 3: Upload a Short Video</AccordionTrigger>
          <AccordionContent className='flex flex-col gap-3'>
            <p>Record and upload a short video (30–60 seconds) showing your TV turned on and working.</p>
            <p className='italic text-gray-500'>This confirms the power of LG’s lasting quality!</p>
          </AccordionContent>
        </AccordionItem>


        <AccordionItem value="item-4">            
          <AccordionTrigger className='text-lg font-bold'>Step 4: Share Your LG Story</AccordionTrigger>
          <AccordionContent className='flex flex-col gap-3'>
            <p>Write a short story between 200 and 500 words about your experience with your LG TV.
Make it emotional, nostalgic, and authentically Nigerian.</p>
            <p>Talk about?:</p>
                <ul>
                    <li>- Memorable family moments around the TV</li>
                    <li>- Iconic Nigerian shows you watched <span className='italic'>(e.g. Super Story, New Masquerade, Village Headmaster, Tales by Moonlight)</span></li>
                    <li>- What makes your LG TV special to you</li>
                </ul>
            
            <p className='italic text-gray-500'>Your story should make us feel the memories!</p>

          </AccordionContent>
        </AccordionItem>



        <AccordionItem value="item-5">            
          <AccordionTrigger className='text-lg font-bold'>Step 5: Answer a Quick Question</AccordionTrigger>
          <AccordionContent className='flex flex-col gap-3'>
            <p>Answer one short question about the new LG AI TV to complete your submission.</p>
            <p className='italic text-gray-500'>Hint: Correct answers could earn you bonus points!</p>
          </AccordionContent>
        </AccordionItem>

        
        <AccordionItem value="item-6">            
          <AccordionTrigger className='text-lg font-bold'>Step 6: Submit Your Entry</AccordionTrigger>
          <AccordionContent className='flex flex-col gap-3'>
            <p>Hit the Submit button and you’re done! </p>
            <p className='italic text-gray-500'>Your entry will appear on our Legacy Timeline Wall</p>
          </AccordionContent>
        </AccordionItem>


      </Accordion>
  )
}

export default AccordionContentSection