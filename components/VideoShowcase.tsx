"use client";

import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX, ExternalLink } from "lucide-react";
import { PRODUCT_IMAGES, YOUTUBE_SHORTS } from "@/lib/config";

export function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <section
      id="videos"
      className="py-16 sm:py-24 bg-[#EFECE5] border-b border-[#E5E3DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-2">
            Real-World Demos
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141517]">
            See them fitted on real cars and bikes.
          </h2>
          <p className="text-[#4B5563] mt-3 text-base">
            Short unedited clips showing installation speed and how visible the
            indicator window is in daylight.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Local MP4 Reel */}
          <div className="rounded-2xl bg-white border border-[#E5E3DC] p-3">
            <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-[#141517]">
              <video
                ref={videoRef}
                src={PRODUCT_IMAGES.demoVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#141517] flex items-center justify-center shadow-sm cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-[#141517] text-xs font-semibold shadow-sm cursor-pointer"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="px-1 pt-3 pb-1">
              <h3 className="font-bold text-sm text-[#141517]">
                Car &amp; Bike Pressure Demo
              </h3>
              <p className="text-xs text-[#6B7280] mt-0.5">
                Quick visual reading in daylight
              </p>
            </div>
          </div>

          {/* YouTube Shorts */}
          {YOUTUBE_SHORTS.map((short) => (
            <div
              key={short.id}
              className="rounded-2xl bg-white border border-[#E5E3DC] p-3"
            >
              <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-[#141517]">
                <iframe
                  src={`https://www.youtube.com/embed/${short.id}?rel=0&modestbranding=1`}
                  title={short.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-1 pt-3 pb-1 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-sm text-[#141517]">
                    {short.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    YouTube Shorts demo
                  </p>
                </div>
                <a
                  href={short.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${short.title} on YouTube`}
                  className="w-8 h-8 rounded-full bg-[#F7F6F2] hover:bg-[#E5E3DC] flex items-center justify-center text-[#141517] shrink-0 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
