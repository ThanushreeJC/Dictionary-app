import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import {FaSearch} from 'react-icons/fa'
import {FcSpeaker} from 'react-icons/fc'

export default function App() {
  const [data, setData] = useState(null)
  const [searchWord, setSearchWord] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function getMeaning() {
    const term = searchWord.trim()
    if (!term) 
      return setError('Please enter a word to search')

    setError('')
    setLoading(true)
    setData(null)

    try {
      const res =  await axios.get(
        `https://api.dictionaryapi.dev/api/v2/entries/en_US/${encodeURIComponent(term)}`
      )

      setData(res.data[0]) 
    }
    catch (err) {
      setError('No results found. Try another word.')
    }
    finally {
      setLoading(false)
    }
  }

  function playAudio() {
    const audioUrl = data?.phonetics?.find((p) => p?.audio)?.audio

    if (!audioUrl) 
      return setError('No audio available for this word')

    new Audio(audioUrl).play()
  }


  return (
    <>
      <div className='App'>
        <h1>Free Dictionary</h1>

        <div className='searchBox'>
          <input type='text' placeholder='Enter Word..' value={searchWord}
              onChange={
                (e) => setSearchWord(e.target.value)
              }
              onKeyDown={
                (e) => {if (e.key === 'Enter') getMeaning() }
              }
          />
          <button onClick={getMeaning}>
            <FaSearch size={18}/>
          </button>

        </div>

        {loading && <p className='status'>Loading...</p>}
        {error && <p className='status error'>{error}</p>}

        {data && (
          <div className='showResults'>
            
            <h2>
              {data.word}{' '}
              <button onClick={playAudio} title='Play pronounciation'>
                <FcSpeaker size={24}/>
              </button>
            </h2>

            <h4>Parts of Speech:</h4>
            <p>{data.meanings?.[0]?.partOfSpeech ?? '-'}</p>

            <h4>Definition:</h4>
            <p>{data.meanings?.[0]?.definitions?.[0]?.definition ?? '-'}</p>

            <h4>Example:</h4>
            <p>{data.meanings?.[0]?.definitions?.[0]?.example ?? '-'}</p>

          </div>
          
        )}
        </div>
        </>
  )}
   
 
