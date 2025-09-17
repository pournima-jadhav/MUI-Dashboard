import React, { useState } from 'react'
import FacebookLoginButton from '../components/FacebookLoginButton'
import SchedulePostForm from '../components/SchedulePostForm'

const Dashboard = () => {
  const [accessToken, setAccessToken] = useState('')
  const [userID, setUserID] = useState('')

  return (
    <div>
      <h1>Instagram Scheduler Dashboard</h1>
      {!accessToken ? (
        <FacebookLoginButton setAccessToken={setAccessToken} setUserID={setUserID} />
      ) : (
        <SchedulePostForm accessToken={accessToken} />
      )}
    </div>
  )
}

export default Dashboard
