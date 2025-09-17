import React, { useState } from 'react'
import axios from 'axios'

const SchedulePostForm = ({ accessToken }) => {
  const [caption, setCaption] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('thinkbeyond.publicvm.com:7443/api/instagram/schedule', {
        accessToken,
        caption,
        imageUrl,
        scheduledTime,
      })
      alert('Post scheduled successfully!')
    } catch (err) {
      console.error(err)
      alert('Error scheduling post')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        required
      />
      <textarea
        placeholder="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        required
      ></textarea>
      <input
        type="datetime-local"
        value={scheduledTime}
        onChange={(e) => setScheduledTime(e.target.value)}
        required
      />
      <button type="submit">Schedule Post</button>
    </form>
  )
}

export default SchedulePostForm
