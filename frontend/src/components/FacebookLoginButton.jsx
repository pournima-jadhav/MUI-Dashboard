import React from 'react'
import FacebookLogin from '@greatsumini/react-facebook-login'

const FacebookLoginButton = ({ setAccessToken, setUserID }) => {
  return (
    <FacebookLogin
      appId={import.meta.env.VITE_FACEBOOK_APP_ID}
      onSuccess={(res) => {
        console.log('Facebook Login Success:', res)
        setAccessToken(res.accessToken)
        setUserID(res.userID)
      }}
      onFail={(err) => {
        console.log('Facebook Login Failed:', err)
      }}
      useRedirect={false}
      scope="instagram_basic,instagram_content_publish,pages_show_list,business_management"
      className="login-button"
    >
      Login with Facebook
    </FacebookLogin>
  )
}

export default FacebookLoginButton
