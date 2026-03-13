import { useEffect, useRef, useState } from 'react'
import { videoAPI } from '../../utils/api'
import './VideoCall.css'

// Try to import Agora SDK, fallback to null if not available
let AgoraRTC: any = null
const loadAgoraSDK = async () => {
  try {
    const module = await import('agora-rtc-sdk-ng')
    return module.default
  } catch (error) {
    console.warn('Agora SDK not available, using fallback mode')
    return null
  }
}

interface VideoCallProps {
  appointmentId: string
  onEndCall: () => void
  userRole: string
  patientName?: string
  doctorName?: string
}

const VideoCall = ({ appointmentId, onEndCall, userRole, patientName, doctorName }: VideoCallProps) => {
  const [isJoined, setIsJoined] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [remoteUsers, setRemoteUsers] = useState<any[]>([])
  const [callDuration, setCallDuration] = useState(0)
  const [videoCallId, setVideoCallId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [useFallback, setUseFallback] = useState(false)
  const [isInitializing, setIsInitializing] = useState(true)

  const clientRef = useRef<any>(null)
  const localVideoTrackRef = useRef<any>(null)
  const localAudioTrackRef = useRef<any>(null)
  const localVideoRef = useRef<HTMLDivElement>(null)
  const remoteVideoRef = useRef<HTMLDivElement>(null)
  const callStartTimeRef = useRef<number>(Date.now())
  const localStreamRef = useRef<MediaStream | null>(null)
  const localVideoElementRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const initVideo = async () => {
      console.log('🎥 Initializing video call...')
      setIsInitializing(true)
      
      const sdk = await loadAgoraSDK()
      if (sdk) {
        console.log('✅ Agora SDK loaded successfully')
        AgoraRTC = sdk
        await initializeAgora()
      } else {
        console.log('⚠️ Agora SDK not available, using fallback mode')
        setUseFallback(true)
        await initializeFallbackVideo()
      }
      
      setIsInitializing(false)
    }

    initVideo()
    
    // Update call duration every second
    const interval = setInterval(() => {
      setCallDuration(Math.floor((Date.now() - callStartTimeRef.current) / 1000))
    }, 1000)

    return () => {
      clearInterval(interval)
      leaveCall()
    }
  }, [])

  const initializeFallbackVideo = async () => {
    try {
      console.log('📹 Requesting camera and microphone access...')
      
      // Check if devices are available
      const devices = await navigator.mediaDevices.enumerateDevices()
      const hasVideo = devices.some(device => device.kind === 'videoinput')
      const hasAudio = devices.some(device => device.kind === 'audioinput')
      
      console.log(`📹 Video devices found: ${hasVideo}`)
      console.log(`🎤 Audio devices found: ${hasAudio}`)

      if (!hasVideo && !hasAudio) {
        throw new Error('No camera or microphone found')
      }

      // Get room details from backend
      const response = await videoAPI.createRoom(appointmentId)
      const { videoCallId: callId } = response.data
      setVideoCallId(callId)
      console.log('✅ Video room created:', callId)

      // Request media with specific constraints
      const constraints: MediaStreamConstraints = {
        video: hasVideo ? {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        } : false,
        audio: hasAudio ? {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        } : false
      }

      console.log('📹 Requesting media with constraints:', constraints)
      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      console.log('✅ Media stream obtained:', stream.getTracks().map(t => `${t.kind}: ${t.label}`))

      localStreamRef.current = stream

      // Log stream details
      console.log('📹 Stream details:')
      stream.getTracks().forEach(track => {
        console.log(`  - ${track.kind}: ${track.label}`)
        console.log(`    enabled: ${track.enabled}, muted: ${track.muted}, readyState: ${track.readyState}`)
        if (track.kind === 'video') {
          const settings = track.getSettings()
          console.log(`    resolution: ${settings.width}x${settings.height}`)
        }
      })

      // Display local video
      if (localVideoRef.current && hasVideo) {
        console.log('📹 Creating video element...')
        console.log('   Container dimensions:', localVideoRef.current.offsetWidth, 'x', localVideoRef.current.offsetHeight)
        
        // Clear any existing video elements
        localVideoRef.current.innerHTML = ''
        
        const videoElement = document.createElement('video')
        videoElement.srcObject = stream
        videoElement.autoplay = true
        videoElement.playsInline = true
        videoElement.muted = true
        videoElement.style.width = '100%'
        videoElement.style.height = '100%'
        videoElement.style.objectFit = 'cover'
        videoElement.style.transform = 'scaleX(-1)' // Mirror effect
        videoElement.style.backgroundColor = '#000' // Black background
        
        // Add event listeners for debugging
        videoElement.onloadedmetadata = () => {
          console.log('✅ Video metadata loaded:', videoElement.videoWidth, 'x', videoElement.videoHeight)
        }
        
        videoElement.onplay = () => {
          console.log('✅ Video started playing')
        }
        
        videoElement.onerror = (e) => {
          console.error('❌ Video element error:', e)
        }
        
        localVideoElementRef.current = videoElement
        localVideoRef.current.appendChild(videoElement)
        
        // Explicitly play the video
        videoElement.play().then(() => {
          console.log('✅ Local video element created and playing')
          console.log('   Video dimensions:', videoElement.videoWidth, 'x', videoElement.videoHeight)
        }).catch(err => {
          console.error('❌ Error playing video:', err)
        })
      } else if (!hasVideo) {
        console.log('⚠️ No video device available, audio only mode')
      }

      setIsJoined(true)
      setError(null)
      console.log('✅ Fallback video initialized successfully')
    } catch (error: any) {
      console.error('❌ Error initializing fallback video:', error)
      
      let errorMessage = 'Failed to access camera and microphone. '
      
      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        errorMessage += 'Please allow camera and microphone permissions in your browser settings.'
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        errorMessage += 'No camera or microphone found. Please connect a device.'
      } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
        errorMessage += 'Camera or microphone is already in use by another application.'
      } else {
        errorMessage += error.message || 'Unknown error occurred.'
      }
      
      setError(errorMessage)
      setIsJoined(false)
    }
  }

  const initializeAgora = async () => {
    if (!AgoraRTC) {
      console.log('⚠️ Agora SDK not available, switching to fallback')
      setUseFallback(true)
      return initializeFallbackVideo()
    }

    try {
      console.log('🎥 Initializing Agora RTC...')
      
      // Create Agora client
      const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' })
      clientRef.current = client

      // Set up event listeners with better error handling
      client.on('user-published', async (user: any, mediaType: string) => {
        console.log('👤 User published:', user.uid, mediaType)
        try {
          await handleUserPublished(user, mediaType)
        } catch (error) {
          console.error('❌ Error handling user published:', error)
        }
      })
      
      client.on('user-unpublished', (user: any, mediaType: string) => {
        console.log('👤 User unpublished:', user.uid, mediaType)
        handleUserUnpublished(user, mediaType)
      })
      
      client.on('user-left', (user: any) => {
        console.log('� User left:', user.uid)
        handleUserLeft(user)
      })

      client.on('connection-state-change', (curState: string, revState: string) => {
        console.log('� Connection state changed:', revState, '->', curState)
      })

      client.on('exception', (event: any) => {
        console.warn('⚠️ Agora exception:', event)
      })

      // Get room details from backend
      console.log('📡 Creating video room...')
      const response = await videoAPI.createRoom(appointmentId)
      const { roomId, token, appID, videoCallId: callId } = response.data

      console.log('✅ Room created:', { roomId, appID })
      
      // Save video call ID
      setVideoCallId(callId)

      // Join the channel with retry logic
      console.log('🚪 Joining channel...')
      let joinAttempts = 0
      const maxAttempts = 3
      
      while (joinAttempts < maxAttempts) {
        try {
          await client.join(appID, roomId, token, null)
          console.log('✅ Joined channel successfully')
          break
        } catch (error) {
          joinAttempts++
          console.warn(`⚠️ Join attempt ${joinAttempts} failed:`, error)
          if (joinAttempts >= maxAttempts) {
            throw error
          }
          await new Promise(resolve => setTimeout(resolve, 1000)) // Wait 1 second before retry
        }
      }

      // Create and publish local tracks with error handling
      console.log('📹 Creating microphone and camera tracks...')
      let audioTrack, videoTrack
      
      try {
        [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks(
          {
            // Audio config
            encoderConfig: 'music_standard',
            AEC: true, // Acoustic Echo Cancellation
            AGC: true, // Auto Gain Control
            ANS: true  // Automatic Noise Suppression
          },
          {
            // Video config
            encoderConfig: {
              width: 640,  // Reduced resolution for better compatibility
              height: 480,
              frameRate: 15, // Reduced frame rate
              bitrateMin: 300,
              bitrateMax: 600
            },
            optimizationMode: 'detail'
          }
        )
      } catch (trackError) {
        console.error('❌ Error creating tracks:', trackError)
        // Try with basic settings
        try {
          [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks()
          console.log('✅ Created tracks with default settings')
        } catch (fallbackError) {
          console.error('❌ Failed to create tracks even with defaults:', fallbackError)
          throw fallbackError
        }
      }
      
      localAudioTrackRef.current = audioTrack
      localVideoTrackRef.current = videoTrack
      console.log('✅ Local tracks created')

      // Play local video
      if (localVideoRef.current && videoTrack) {
        localVideoRef.current.innerHTML = '' // Clear any existing content
        
        // Create a container div for better control
        const container = document.createElement('div')
        container.style.width = '100%'
        container.style.height = '100%'
        container.style.position = 'relative'
        container.style.backgroundColor = '#000'
        container.id = 'local-video-container'
        
        localVideoRef.current.appendChild(container)
        
        // Play video track in the container
        try {
          videoTrack.play(container, { mirror: true })
          console.log('✅ Local video playing in container')
        } catch (playError) {
          console.error('❌ Error playing local video:', playError)
        }
        
        // Verify video is playing
        setTimeout(() => {
          const videoElement = container.querySelector('video')
          if (videoElement) {
            console.log('✅ Video element found:', {
              width: videoElement.videoWidth,
              height: videoElement.videoHeight,
              paused: videoElement.paused,
              readyState: videoElement.readyState
            })
          } else {
            console.error('❌ Video element not found in container')
          }
        }, 1000)
      }

      // Publish local tracks
      console.log('📤 Publishing local tracks...')
      try {
        await client.publish([audioTrack, videoTrack])
        console.log('✅ Local tracks published')
      } catch (publishError) {
        console.error('❌ Error publishing tracks:', publishError)
        // Continue anyway - the call might still work
      }

      setIsJoined(true)
      setError(null)
      console.log('✅ Successfully joined video call with Agora')

      // Show a message that the call is ready
      console.log('🎉 Video call is ready! Waiting for other participant...')
      
    } catch (error: any) {
      console.error('❌ Error initializing Agora:', error)
      
      let errorMessage = 'Failed to start video call. '
      
      if (error.code === 'PERMISSION_DENIED') {
        errorMessage += 'Please allow camera and microphone permissions.'
      } else if (error.code === 'DEVICE_NOT_FOUND') {
        errorMessage += 'No camera or microphone found.'
      } else {
        errorMessage += error.message || 'Trying fallback mode...'
      }
      
      setError(errorMessage)
      console.log('⚠️ Switching to fallback mode...')
      setUseFallback(true)
      setTimeout(() => initializeFallbackVideo(), 1000)
    }
  }

  const handleUserPublished = async (user: any, mediaType: string) => {
    const client = clientRef.current
    if (!client) return

    console.log(`👤 User published ${mediaType}:`, user.uid)

    try {
      await client.subscribe(user, mediaType as 'audio' | 'video')
      console.log(`✅ Subscribed to user ${mediaType}:`, user.uid)

      if (mediaType === 'video') {
        setRemoteUsers(prev => {
          const exists = prev.find(u => u.uid === user.uid)
          if (exists) return prev
          return [...prev, user]
        })

        // Play remote video
        setTimeout(() => {
          if (remoteVideoRef.current) {
            remoteVideoRef.current.innerHTML = '' // Clear placeholder
            user.videoTrack?.play(remoteVideoRef.current)
            console.log('✅ Remote video playing')
          }
        }, 100)
      }

      if (mediaType === 'audio') {
        user.audioTrack?.play()
        console.log('✅ Remote audio playing')
      }
    } catch (error) {
      console.error(`❌ Error subscribing to user ${mediaType}:`, error)
    }
  }

  const handleUserUnpublished = (user: any, mediaType: string) => {
    console.log(`👤 User unpublished ${mediaType}:`, user.uid)
    if (mediaType === 'video') {
      setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid))
    }
  }

  const handleUserLeft = (user: any) => {
    console.log('👤 User left:', user.uid)
    setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid))
  }

  const toggleMute = async () => {
    try {
      if (useFallback && localStreamRef.current) {
        const audioTracks = localStreamRef.current.getAudioTracks()
        audioTracks.forEach(track => {
          track.enabled = isMuted // Toggle: if muted, enable it
        })
        setIsMuted(!isMuted)
        console.log(`🎤 Audio ${!isMuted ? 'muted' : 'unmuted'}`)
      } else if (localAudioTrackRef.current) {
        await localAudioTrackRef.current.setEnabled(isMuted) // Toggle: if muted, enable it
        setIsMuted(!isMuted)
        console.log(`🎤 Audio ${!isMuted ? 'muted' : 'unmuted'}`)
      }
    } catch (error) {
      console.error('❌ Error toggling mute:', error)
    }
  }

  const toggleVideo = async () => {
    try {
      if (useFallback && localStreamRef.current) {
        const videoTracks = localStreamRef.current.getVideoTracks()
        videoTracks.forEach(track => {
          track.enabled = isVideoOff // Toggle: if off, enable it
        })
        setIsVideoOff(!isVideoOff)
        console.log(`📹 Video ${!isVideoOff ? 'off' : 'on'}`)
      } else if (localVideoTrackRef.current) {
        await localVideoTrackRef.current.setEnabled(isVideoOff) // Toggle: if off, enable it
        setIsVideoOff(!isVideoOff)
        console.log(`📹 Video ${!isVideoOff ? 'off' : 'on'}`)
      }
    } catch (error) {
      console.error('❌ Error toggling video:', error)
    }
  }

  const leaveCall = async () => {
    try {
      console.log('📞 Leaving call...')
      
      if (useFallback && localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => {
          track.stop()
          console.log(`🛑 Stopped ${track.kind} track`)
        })
        localStreamRef.current = null
      } else {
        // Stop local tracks
        if (localAudioTrackRef.current) {
          localAudioTrackRef.current.stop()
          localAudioTrackRef.current.close()
          localAudioTrackRef.current = null
          console.log('🛑 Stopped audio track')
        }
        
        if (localVideoTrackRef.current) {
          localVideoTrackRef.current.stop()
          localVideoTrackRef.current.close()
          localVideoTrackRef.current = null
          console.log('🛑 Stopped video track')
        }

        // Leave channel
        if (clientRef.current) {
          await clientRef.current.leave()
          clientRef.current = null
          console.log('🚪 Left channel')
        }
      }

      // Clear video elements
      if (localVideoRef.current) {
        localVideoRef.current.innerHTML = ''
      }
      if (remoteVideoRef.current) {
        remoteVideoRef.current.innerHTML = ''
      }

      // Update appointment status
      if (videoCallId) {
        console.log('💾 Saving call details...')
        await videoAPI.endCall(appointmentId, videoCallId, callDuration)
        console.log('✅ Call details saved')
      }

      setIsJoined(false)
      console.log('✅ Call ended successfully')
    } catch (error) {
      console.error('❌ Error leaving call:', error)
    }
  }

  const handleEndCall = async () => {
    await leaveCall()
    onEndCall()
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="video-call-container">
      <div className="video-call-header">
        <div className="call-info">
          <h2>
            {userRole === 'doctor' 
              ? `Consultation with ${patientName}`
              : `Consultation with Dr. ${doctorName}`}
          </h2>
          <div className="call-duration">
            <span className="duration-icon">🕐</span>
            {formatDuration(callDuration)}
          </div>
        </div>
        <button className="btn-end-call" onClick={handleEndCall}>
          End Call
        </button>
      </div>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      <div className="video-grid">
        {/* Remote Video */}
        <div className="video-main" ref={remoteVideoRef}>
          {remoteUsers.length === 0 && (
            <div className="video-placeholder">
              <div className="waiting-indicator">
                <div className="spinner"></div>
                <p>Waiting for {userRole === 'doctor' ? 'patient' : 'doctor'} to join...</p>
                {useFallback && <p className="fallback-note">Using basic video mode</p>}
                {isJoined && !useFallback && (
                  <p className="success-note">✅ Your video is working! Waiting for other person...</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Local Video */}
        <div className="video-local" ref={localVideoRef}>
          {!isJoined && (
            <div className="video-off-overlay">
              <span className="video-off-icon">📹</span>
              <p>Connecting...</p>
            </div>
          )}
          {isVideoOff && isJoined && (
            <div className="video-off-overlay">
              <span className="video-off-icon">📹</span>
              <p>Camera Off</p>
            </div>
          )}
        </div>
      </div>

      <div className="video-controls">
        <button 
          className={`control-btn ${isMuted ? 'active' : ''}`}
          onClick={toggleMute}
        >
          <span className="control-icon">{isMuted ? '🔇' : '🎤'}</span>
          <span>{isMuted ? 'Unmute' : 'Mute'}</span>
        </button>

        <button 
          className={`control-btn ${isVideoOff ? 'active' : ''}`}
          onClick={toggleVideo}
        >
          <span className="control-icon">{isVideoOff ? '📹' : '📹'}</span>
          <span>{isVideoOff ? 'Start Video' : 'Stop Video'}</span>
        </button>

        <button className="control-btn danger" onClick={handleEndCall}>
          <span className="control-icon">📞</span>
          <span>End Call</span>
        </button>
      </div>

      {!isJoined && !error && (
        <div className="connecting-overlay">
          <div className="spinner"></div>
          <p>{isInitializing ? 'Initializing video call...' : 'Connecting to video call...'}</p>
          <p className="hint">Please allow camera and microphone access when prompted</p>
        </div>
      )}
    </div>
  )
}

export default VideoCall
