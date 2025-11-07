import { useEffect, useState } from 'react';
import {
  LiveKitRoom,
  RoomAudioRenderer,
  StartAudio,
  useVoiceAssistant,
  BarVisualizer,
  DisconnectButton,
} from '@livekit/components-react';
import '@livekit/components-styles';

/* ---------------- VoiceAssistant UI ---------------- */
function VoiceAssistantControl() {
  const { state, audioTrack } = useVoiceAssistant();

  const stateMessages: Record<string, { emoji: string; text: string }> = {
    connecting: { emoji: '🔄', text: 'Connecting to voice session...' },
    initializing: { emoji: '⚙️', text: 'Initializing voice assistant...' },
    listening: { emoji: '🎤', text: 'Listening to you...' },
    thinking: { emoji: '🤔', text: 'Processing your thoughts...' },
    speaking: { emoji: '🗣️', text: 'Therapist is speaking...' },
    idle: { emoji: '✨', text: 'Ready to listen' },
  };

  const currentState = stateMessages[state] || stateMessages.idle;

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      {/* Status Display */}
      <div className="text-center space-y-2">
        <div className="text-6xl mb-4">{currentState.emoji}</div>
        <div className="text-xl font-semibold text-primary">
          {currentState.text}
        </div>
      </div>

      {/* Audio Visualizer */}
      {audioTrack && (
        <div className="w-full max-w-md bg-gray-100 rounded-lg p-6 shadow-md">
          <div className="h-24 flex items-center justify-center">
            <BarVisualizer
              state={state}
              barCount={7}
              trackRef={audioTrack}
              className="h-full w-full"
              options={{
                minHeight: 20,
                maxHeight: 80,
              }}
            />
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="text-center text-sm text-gray-600 max-w-md">
        <p>
          Speak naturally about what's on your mind. The AI therapist will
          listen and respond with empathy and understanding.
        </p>
      </div>

      {/* Disconnect Button */}
      <DisconnectButton className="mt-4 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium">
  End Voice Session
</DisconnectButton>

    </div>
  );
}

/* ---------------- VoiceTherapistSession ---------------- */

interface VoiceTherapistSessionProps {
  username: string;
  onDisconnect?: () => void;
}

export function VoiceTherapistSession({
  username,
  onDisconnect,
}: VoiceTherapistSessionProps) {
  const [token, setToken] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getToken() {
      try {
        setLoading(true);

        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(
          `${apiUrl}/api/livekit/token?room=therapy-session&username=${encodeURIComponent(username)}`
        );

        if (!response.ok) {
          throw new Error('Failed to get LiveKit token');
        }

        const data = await response.json();

        // ✅ Fix: handle both possible key names safely
        const receivedToken = data.token || data.accessToken;

        if (!receivedToken || typeof receivedToken !== 'string') {
          throw new Error('Invalid token received from server');
        }

        setToken(receivedToken);
      } catch (err) {
        console.error('Error getting token:', err);
        setError(err instanceof Error ? err.message : 'Failed to connect');
      } finally {
        setLoading(false);
      }
    }

    getToken();
  }, [username]);

  /* ---- Error Screen ---- */
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8">
        <div className="max-w-md bg-white rounded-lg shadow-lg p-6 text-center space-y-4">
          <div className="text-4xl">⚠️</div>
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Connection Error</h3>
            <p className="text-sm text-gray-600">{error}</p>
          </div>
          <button
            onClick={onDisconnect}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Return to Chat
          </button>
        </div>
      </div>
    );
  }

  /* ---- Loading Screen ---- */
  if (loading || !token) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 space-y-4">
        <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-600">Initializing voice session...</p>
      </div>
    );
  }

  /* ---- LiveKit Session ---- */
  return (
    <LiveKitRoom
      token={token} // ✅ now a plain string
      serverUrl={import.meta.env.VITE_LIVEKIT_URL}
      connect={true}
      audio={true}
      video={false}
      className="h-full w-full"
      onDisconnected={onDisconnect}
    >
      <StartAudio label="Click to enable audio" className="lk-button lk-start-audio-button" />
      <VoiceAssistantControl />
      <RoomAudioRenderer />
    </LiveKitRoom>
  );
}
