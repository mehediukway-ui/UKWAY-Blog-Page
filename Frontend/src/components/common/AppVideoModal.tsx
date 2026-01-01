'use client'
import React from 'react';
import ModalVideo from 'react-modal-video';
import { useVideoModal } from '@/contexts/VideoModalContext';

const AppVideoModal: React.FC = () => {
  const { isVideoModalOpen, videoLink, closeVideoModal } = useVideoModal();

  return (
    <ModalVideo
      channel="youtube"
      isOpen={isVideoModalOpen}
      videoId={videoLink}
      onClose={closeVideoModal}
    />
  );
};

export default AppVideoModal;
