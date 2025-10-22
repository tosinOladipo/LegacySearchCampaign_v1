import React from 'react'
import Container from './Container'

type PageHeaderType = {
    pageTitle: string;
    pageCopy: string;
}

const PageHeader = ({pageTitle, pageCopy}: PageHeaderType) => {
  return (
    <section className='header-section w-full h-[40vh] text-center flex justify-center items-center'>
        <Container className='flex flex-col gap-4'>
             <h1 className='text-4xl font-extrabold tracking-tight'>{pageTitle}</h1>
             <p className='tracking-tight w-[70%] mx-auto'>{pageCopy}</p>
        </Container>
       
    </section>
  )
}

export default PageHeader