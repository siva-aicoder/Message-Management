import React from 'react';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  title: string;
  body: string;
  list_of_stores: string[];
  user_id: string;
  date_created: string;
}

const Messages: React.FC = () => {
  const navigate = useNavigate();

  const handleCreateMessageClick = () => {
    navigate('/create-message');
  };

  return (
    <div>
      {/* Existing code */}
      <button
        onClick={handleCreateMessageClick}
        className="bg-[#1e3a5f] hover:bg-[#2d4a6f] text-white px-6 py-3 rounded-lg transition-colors"
      >
        Create Message
      </button>
      {/* Existing code */}
    </div>
  );
};

export default Messages;
