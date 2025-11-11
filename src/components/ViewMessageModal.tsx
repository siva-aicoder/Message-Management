import { X } from 'lucide-react';

interface Message {
  id: string;
  title: string;
  body: string;
  list_of_stores: string[];
  user_id: string;
  date_created: string;
}

interface ViewMessageModalProps {
  message: Message;
  onClose: () => void;
}

export default function ViewMessageModal({ message, onClose }: ViewMessageModalProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Message Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">ID</label>
            <p className="text-gray-800 font-mono text-sm">{message.id}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Date Created</label>
            <p className="text-gray-800">{formatDate(message.date_created)}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Title</label>
            <p className="text-gray-800 font-medium">{message.title}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Message</label>
            <p className="text-gray-800 whitespace-pre-wrap">{message.body}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">
              Stores ({message.list_of_stores.length})
            </label>
            <div className="border rounded-lg p-3 max-h-40 overflow-y-auto bg-gray-50">
              <div className="flex flex-wrap gap-2">
                {message.list_of_stores.map((store, index) => (
                  <span
                    key={index}
                    className="bg-[#1e3a5f] text-white px-3 py-1 rounded text-sm"
                  >
                    {store}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
