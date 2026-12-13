import React from 'react'
import './App.css'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const SHORT_BASE = 'http://localhost:3000'
//APP FE
const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18" />
    <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
  </svg>
)

const App = () => {

  const[urls,setUrls]=useState([])
  const[inputValue,setInputValue]=useState('')
  const[currentUrl,setCurrentUrl]=useState(null)
  const[error,setError]=useState('')
  const[copiedId,setCopiedId]=useState(null)

  async function fetchUrls(){
    const response = await axios.get("http://localhost:5173/api/urls")
    const responseData = response.data //jo console mein dikkh rha hai

    setUrls(responseData.data.urls)
    console.log(responseData)
  }

  const createShortUrl=async()=>{
    try{
      setError('')
      const response = await axios.post("http://localhost:5173/api/urls",{
        url:inputValue,
      })
      setCurrentUrl({
        originalUrl:response.data.data.originalUrl,
        shortCode:response.data.data.shortCode
      })
      setInputValue('')
      fetchUrls() //jo new urls db mein create huyi hongi unko phirse  fetch karega or FE pe display kardega
    }catch(err){
      setError('Enter valid url')
    }
  }

  const deleteUrl=async(id)=>{
    await axios.delete(`http://localhost:5173/api/urls/${id}`)
    fetchUrls() //saari urls wapas display ho jaaye
  }

  // short link copy karega aur 2 second baad button wapas "Copy" ho jayega
  const copyUrl=async(id,shortCode)=>{
    try{
      await navigator.clipboard.writeText(`${SHORT_BASE}/${shortCode}`)
      setCopiedId(id)
      setTimeout(()=>setCopiedId(null),2000)
    }catch(err){
      console.log('Copy failed',err)
    }
  }

  useEffect(()=>{
    fetchUrls()

    // jab user wapas is tab pe aaye (short link wale tab se), clicks dobara fetch karo
    const handleFocus = () => fetchUrls()
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  },[])

  const totalClicks = urls.reduce((sum,u)=>sum+(u.clicks||0),0)

  return (
    <main className='min-h-screen bg-stone-100 px-4 py-12 sm:px-10 sm:py-16 flex flex-col items-center gap-6'>

      {/* Heading */}
      <div className='w-full max-w-4xl flex flex-col gap-2'>
        <h1 className='text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl'>
          Shorten your <span className='text-orange-500'>links</span>
        </h1>
        <p className='text-stone-500'>Paste a long url, get a short one, and track how many times it is clicked.</p>
      </div>

      {/* Input */}
      <div className='w-full max-w-4xl flex flex-col gap-2'>
        <div className='flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-stone-200 focus-within:ring-2 focus-within:ring-orange-500 sm:flex-row'>
          <input
          type='text'
          value={inputValue}
          onChange={(e)=>{setInputValue(e.target.value); setError('')}}
          onKeyDown={(e)=>{ if(e.key==='Enter') createShortUrl() }}
          placeholder='enter the url'
          className='w-full rounded-xl bg-transparent px-4 py-3 outline-none placeholder:text-stone-400'
          />
          <button onClick={createShortUrl} className='cursor-pointer rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600 active:scale-95'>shorten</button>
        </div>
        {error && <p className='rounded-xl bg-red-50 px-4 py-2 text-sm text-red-700 ring-1 ring-red-200'>{error}</p>}
      </div>

      {/* Latest short link */}
      {currentUrl && (
        <div className='w-full max-w-4xl flex flex-col gap-3 rounded-2xl bg-stone-900 p-5 text-white sm:flex-row sm:items-center sm:justify-between'>
          <div className='min-w-0'>
            <p className='text-sm text-stone-400'>Your short link is ready</p>
            <a href={`${SHORT_BASE}/${currentUrl.shortCode}`} target='_blank' className='block truncate font-mono text-lg font-bold text-orange-400 hover:underline'>
              {`${SHORT_BASE}/${currentUrl.shortCode}`}
            </a>
          </div>
          <button
            onClick={()=>copyUrl('current',currentUrl.shortCode)}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-semibold transition ${copiedId==='current' ? 'bg-green-500 text-white' : 'bg-white text-stone-900 hover:bg-orange-100'}`}
          >
            {copiedId==='current' ? <CheckIcon /> : <CopyIcon />}
            {copiedId==='current' ? 'Copied' : 'Copy link'}
          </button>
        </div>
      )}

      {/* List */}
      <div className='w-full max-w-4xl flex flex-col gap-3'>
        <div className='flex items-baseline justify-between'>
          <h2 className='text-xl font-semibold text-stone-900'>Your links</h2>
          {urls.length > 0 && (
            <p className='text-sm text-stone-500'>{urls.length} {urls.length===1?'link':'links'} · {totalClicks} {totalClicks===1?'click':'clicks'}</p>
          )}
        </div>

        {urls.length === 0 && (
          <div className='rounded-2xl border border-dashed border-stone-300 px-6 py-10 text-center text-stone-500'>
            No links yet. Paste a url above to create your first short link.
          </div>
        )}

        {
          urls.map(url => {
            return (
              <div key={url._id} className='flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 transition hover:shadow-md sm:flex-row sm:items-center sm:gap-6'>
                <a href={`${SHORT_BASE}/${url.shortCode}`} target='_blank' onClick={()=>setTimeout(fetchUrls,800)} className='shrink-0 font-mono text-lg font-bold text-orange-600 hover:underline sm:w-32'>{url.shortCode}</a>
                <p className='min-w-0 flex-1 truncate text-sm text-stone-500' title={url.originalUrl}>{url.originalUrl}</p>

                <div className='flex items-center justify-between gap-4 sm:justify-end'>
                  <div className='text-center'>
                    <p className='font-mono text-xl font-bold leading-none text-stone-900'>{url.clicks}</p>
                    <p className='text-xs text-stone-500'>{url.clicks===1?'click':'clicks'}</p>
                  </div>

                  <div className='flex shrink-0 gap-2'>
                    <button
                      onClick={()=>copyUrl(url._id,url.shortCode)}
                      className={`flex w-24 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${copiedId===url._id ? 'bg-green-100 text-green-700' : 'bg-stone-100 text-stone-700 hover:bg-orange-100 hover:text-orange-700'}`}
                    >
                      {copiedId===url._id ? <CheckIcon /> : <CopyIcon />}
                      {copiedId===url._id ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      onClick={()=>deleteUrl(url._id)}
                      aria-label='Delete'
                      className='cursor-pointer rounded-lg bg-stone-100 p-2.5 text-stone-500 transition hover:bg-red-100 hover:text-red-600'
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        }
      </div>

    </main>
  )
}

export default App