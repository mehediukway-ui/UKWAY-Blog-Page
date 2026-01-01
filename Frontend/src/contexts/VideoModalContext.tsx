"use client";
import React, { createContext, useContext, useState } from "react";

type VideoModalContextType = {
  isVideoModalOpen: boolean;
  videoLink: string;
  openVideoModal: (videoLink: string) => void;
  closeVideoModal: () => void;
};

const VideoModalContext = createContext<VideoModalContextType>({
  isVideoModalOpen: false,
  videoLink: "",
  openVideoModal: () => {},
  closeVideoModal: () => {},
});

export const useVideoModal = () => useContext(VideoModalContext);

type VideoModalProviderProps = {
  children: React.ReactNode;
};

export const VideoModalProvider: React.FC<VideoModalProviderProps> = ({
  children,
}) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [videoLink, setVideoLink] = useState("");

  const openVideoModal = (link: string) => {
    setVideoLink(link);
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
    setVideoLink("");
  };

  return (
    <VideoModalContext.Provider
      value={{ isVideoModalOpen, videoLink, openVideoModal, closeVideoModal }}
    >
      {children}
    </VideoModalContext.Provider>
  );
};
