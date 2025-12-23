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
    <PageLayout>
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Messages</h1>
          <button
            onClick={handleCreateMessageClick}
            className="bg-[#1e3a5f] hover:bg-[#2d4a6f] text-white px-6 py-3 rounded-lg transition-colors"
          >
            Create Message
          </button>
        </div>
      </div>
    </PageLayout>
  );
};

export default Messages;
