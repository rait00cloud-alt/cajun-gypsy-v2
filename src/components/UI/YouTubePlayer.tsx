import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Pause, Play } from "lucide-react";

type YTPlayerInstance = {
  destroy(): void;
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getDuration(): number;
  getCurrentTime(): number;
};

type YTPlayerOptions = {
  width: string;
  height: string;
  videoId: string;
  playerVars: Record<string, number>;
  events: {
    onReady?: () => void;
    onStateChange?: (event: { data: number }) => void;
  };
};

type YTConstructor = {
  new (element: HTMLElement, options: YTPlayerOptions): YTPlayerInstance;
};

type YTNamespace = {
  Player: YTConstructor;
  PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const formatTime = (seconds: number) => {
  if (!isFinite(seconds) || seconds < 0) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const secondsPart = Math.floor(seconds % 60);

  return `${minutes}:${secondsPart.toString().padStart(2, "0")}`;
};

type YouTubePlayerProps = {
  videoId: string;
  title: string;
};

export default function YouTubePlayer({
  videoId,
  title,
}: YouTubePlayerProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const hideControlsTimeout = useRef<number | null>(null);

  const [apiReady, setApiReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(true);

  /*
   * Load YouTube IFrame API
   */
  useEffect(() => {
    if (window.YT?.Player) {
      setApiReady(true);
      return;
    }

    const previousCallback = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      setApiReady(true);
    };

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");

      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;

      document.head.appendChild(script);
    }

    return () => {
      window.onYouTubeIframeAPIReady = previousCallback;
    };
  }, []);

  /*
   * Create / destroy YouTube player
   */
  useEffect(() => {
    if (!apiReady || !hostRef.current || !videoId || !window.YT) return;
    const YT = window.YT;

    // Destroy previous player
    playerRef.current?.destroy?.();
    playerRef.current = null;

    playerRef.current = new YT.Player(hostRef.current, {
      width: "100%",
      height: "100%",
      videoId,

      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        modestbranding: 1,
        rel: 0,
        iv_load_policy: 3,
        playsinline: 1,
        fs: 0,
      },

      events: {
        onReady: () => {
          const player = playerRef.current;

          if (!player) return;

          const d = player.getDuration();

          if (d) {
            setDuration(d);
          }

          player.playVideo();
        },

        onStateChange: (event: { data: number }) => {
          const player = playerRef.current;

          if (!player) return;

          if (event.data === YT.PlayerState.PLAYING) {
            setPlaying(true);
            setEnded(false);

            const d = player.getDuration();

            if (d) {
              setDuration(d);
            }
          }

          if (event.data === YT.PlayerState.PAUSED) {
            setPlaying(false);
          }

          if (event.data === YT.PlayerState.ENDED) {
            setPlaying(false);
            setEnded(true);
            setProgress(duration);
          }
        },
      },
    });

    /*
     * Update progress
     */
    intervalRef.current = window.setInterval(() => {
      const player = playerRef.current;

      if (!player?.getCurrentTime) return;

      setProgress(player.getCurrentTime());

      const d = player.getDuration?.();

      if (d && d !== duration) {
        setDuration(d);
      }
    }, 250);

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
  }, [apiReady, videoId]);

  /*
   * Hide custom controls after inactivity
   */
  const showControls = () => {
    setControlsVisible(true);

    if (hideControlsTimeout.current) {
      window.clearTimeout(hideControlsTimeout.current);
    }

    if (playing) {
      hideControlsTimeout.current = window.setTimeout(() => {
        setControlsVisible(false);
      }, 2500);
    }
  };

  useEffect(() => {
    if (!playing) {
      setControlsVisible(true);

      if (hideControlsTimeout.current) {
        window.clearTimeout(hideControlsTimeout.current);
      }

      return;
    }

    showControls();

    return () => {
      if (hideControlsTimeout.current) {
        window.clearTimeout(hideControlsTimeout.current);
      }
    };
  }, [playing]);

  /*
   * Play / pause
   */
  const toggle = () => {
    const player = playerRef.current;

    if (!player) return;

    if (ended) {
      player.seekTo(0, true);
      player.playVideo();

      setProgress(0);
      setEnded(false);
      setPlaying(true);

      return;
    }

    if (playing) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  /*
   * Seek
   */
  const seek = (event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();

    const player = playerRef.current;
    const bar = barRef.current;

    if (!player || !bar || !duration) return;

    const rect = bar.getBoundingClientRect();

    const ratio = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width)
    );

    const newTime = ratio * duration;

    player.seekTo(newTime, true);
    setProgress(newTime);

    showControls();
  };

  const pct = duration
    ? Math.min(100, Math.max(0, (progress / duration) * 100))
    : 0;

  return (
    <div
      className="relative aspect-video w-full overflow-hidden bg-black"
      onMouseMove={showControls}
      onMouseEnter={showControls}
    >
      {/* YouTube player */}
      <div
        ref={hostRef}
        className="absolute inset-0 h-full w-full"
        aria-label={title}
      />

      {/* Loading */}
      {!apiReady && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black text-white">
          Loading...
        </div>
      )}

      {/* Click-to-play/pause layer */}
      <button
        type="button"
        onClick={toggle}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer"
        aria-label={playing ? "Pause" : "Play"}
      />

      {/* Custom controls */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 pb-3 pt-10 transition-opacity duration-200 ${
          controlsVisible
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Progress */}
        <div
          ref={barRef}
          onClick={seek}
          className="relative h-1 w-full cursor-pointer rounded-full bg-white/25"
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-white"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Bottom controls */}
        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className="cursor-pointer text-white transition-colors hover:text-white/70"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>

          <span className="font-helvetica text-xs text-white/80">
            {formatTime(progress)} / {formatTime(duration)}
          </span>
        </div>
      </div>
    </div>
  );
}